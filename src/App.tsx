/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { 
  motion, 
  AnimatePresence 
} from "motion/react";
import { 
  Coffee, 
  Sparkles, 
  MapPin, 
  Phone, 
  Clock, 
  ChevronRight, 
  Heart, 
  Star, 
  Calendar, 
  Users, 
  Send, 
  MessageSquare, 
  Check, 
  Menu, 
  X, 
  ArrowUpRight, 
  Compass, 
  FileText, 
  ShoppingBag, 
  Flame, 
  GlassWater, 
  Award,
  ChevronLeft,
  ThumbsUp,
  AlertCircle,
  Instagram
} from "lucide-react";

// Types
interface MenuItem {
  id: string;
  name: string;
  ukrName: string;
  price: number;
  category: "coffee" | "dessert" | "savoury";
  description: string;
  ukrDescription: string;
  rating: number;
  badge?: string;
  prepTime: string;
  ingredients: string[];
  image: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
}

interface Reservation {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  specialRequests: string;
  id: string;
}

export default function App() {
  // Navigation State
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Reservation States
  const [reserveName, setReserveName] = useState("");
  const [reservePhone, setReservePhone] = useState("");
  const [reserveDate, setReserveDate] = useState("");
  const [reserveTime, setReserveTime] = useState("");
  const [reserveGuests, setReserveGuests] = useState("2");
  const [reserveNotes, setReserveNotes] = useState("");
  const [isReserving, setIsReserving] = useState(false);
  const [reservationSuccess, setReservationSuccess] = useState<Reservation | null>(null);

  // Load existing reservation from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("kimbo_reservation");
    if (saved) {
      try {
        setReservationSuccess(JSON.parse(saved));
      } catch (err) {
        console.error("Failed to parse saved reservation:", err);
      }
    }
  }, []);

  // Premium Custom Routing State (Supporting /menu, /desserts, /drinks, /savoury)
  const [currentPath, setCurrentPath] = useState(() => {
    const path = window.location.pathname;
    if (["/menu", "/desserts", "/drinks", "/savoury"].includes(path)) {
      return path;
    }
    const hash = window.location.hash;
    if (hash === "#menu" || hash === "/menu") return "/menu";
    if (hash === "#desserts" || hash === "/desserts") return "/desserts";
    if (hash === "#drinks" || hash === "/drinks") return "/drinks";
    if (hash === "#savoury" || hash === "/savoury") return "/savoury";
    return "/";
  });

  const navigateTo = (path: string) => {
    window.history.pushState(null, "", path);
    setCurrentPath(path);
    if (path !== "/") {
      setTimeout(() => {
        const el = document.getElementById("curated-menu");
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (["/", "/menu", "/desserts", "/drinks", "/savoury"].includes(path)) {
        setCurrentPath(path);
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Map route path to menu category state
  const currentMenuCategory = 
    currentPath === "/drinks" ? "coffee" : 
    currentPath === "/desserts" ? "dessert" : 
    currentPath === "/savoury" ? "savoury" : "all";

  const [selectedMenuItem, setSelectedMenuItem] = useState<MenuItem | null>(null);

  // Testimonials Slider State
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  // Interactive AI host state
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      id: "initial",
      role: "model",
      text: "Вітаємо у Кімбо! Я ваш персональний AI-хост. Рада допомогти вам обрати ідеальну спешелті каву чи наш славнозвісний домашній торт 'Наполеон'. Опишіть ваші побажання чи сьогоднішній настрій, і я підберу для вас вишукану комбінацію.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [aiTyping, setAiTyping] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Active section spy on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "about", "curated-menu", "experience", "why-us", "testimonials", "booking", "contact"];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Menu Items Catalog
  const menuItems: MenuItem[] = [
    {
      id: "ethiopia-v60",
      name: "Ethiopian Yirgacheffe V60",
      ukrName: "Ефіопія Їргачеф V60",
      price: 140,
      category: "coffee",
      description: "Delicately brewed pour-over coffee with vibrant bergamot, sweet jasmine notes, and a sparkling citrus acidity.",
      ukrDescription: "Пуровер з яскравими нотами бергамоту, солодкого жасмину та витонченою цитрусовою кислинкою.",
      rating: 4.9,
      badge: "Signature Brew",
      prepTime: "5 хв",
      ingredients: ["Свіжозмелені зерна Ефіопії", "Фільтрована гаряча вода (92°C)", "Заварено з любов'ю"],
      image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "cappuccino",
      name: "Premium Cappuccino",
      ukrName: "Капучино",
      price: 95,
      category: "coffee",
      description: "Creamy espresso blended with smoothly textured frothed milk and a beautiful latte art finish.",
      ukrDescription: "Шовковистий збалансований капучино на основі подвійного допіо-еспресо та густої молочної мікропінки.",
      rating: 4.9,
      badge: "Класика Кімбо",
      prepTime: "3 хв",
      ingredients: ["Фірмовий еспресо-бленд Кімбо", "Свіже незбиране молоко 3.2%"],
      image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "flat-white-velvet",
      name: "Velvet Flat White",
      ukrName: "Флет Вайт",
      price: 110,
      category: "coffee",
      description: "Double ristretto over perfectly stretched Microfoam, resulting in a sweet, highly-concentrated luxury cup.",
      ukrDescription: "Подвійний рістретто та ідеально збита молочна мікропіна для солодкого, концентрованого та ніжнішого смаку.",
      rating: 4.8,
      badge: "Фаворит Гурманів",
      prepTime: "3 хв",
      ingredients: ["Допіо Рістретто", "Свіже незбиране молоко 3.2%"],
      image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "matcha-latte",
      name: "Uji Ceremonial Matcha Latte",
      ukrName: "Матча Латте",
      price: 140,
      category: "coffee",
      description: "Uji organic matcha whisked to perfection with rich frothed milk.",
      ukrDescription: "Церемоніальна японська зелена матча Uji, збита вінчиком з делікатним текстурованим альтернативним або цільним молоком.",
      rating: 4.9,
      badge: "Церемоніальний",
      prepTime: "4 хв",
      ingredients: ["Матча Uji", "Органічні вершки", "Молоко за вибором"],
      image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "cardamom-gold-latte",
      name: "Cardamom & Gold leaf Latte",
      ukrName: "Кардамоново-Золотий Латте",
      price: 180,
      category: "coffee",
      description: "Velvety textured warm milk infused with organic crushed cardamom pods, signature espresso, and real 24k gold leaf.",
      ukrDescription: "Шовковисте молоко з додаванням органічного меленого кардамону, еспресо та справжнього сусального 24-каратного золота.",
      rating: 5.0,
      badge: "Преміум Арт",
      prepTime: "4 хв",
      ingredients: ["Спешелті еспресо суміш", "Органічне молоко на вибір", "Мелений кардамон", "Харчове золото 24К"],
      image: "https://images.unsplash.com/photo-1570968915860-54d5c301fc9f?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "legendary-napoleon",
      name: "Signature Napoleon Cake",
      ukrName: "Легендарний Торт 'Наполеон'",
      price: 240,
      category: "dessert",
      description: "Our absolute masterpiece. 256 tissue-thin layers of buttery puff pastry sandwiched with rich, vanilla-bean infused organic custard cream.",
      ukrDescription: "Наш абсолютний шедевр. 256 найтонших шарів листкового тіста та ніжний заварний крем зі справжньою стручковою ваніллю маститого французького бренду.",
      rating: 4.9,
      badge: "Славнозвісний",
      prepTime: "Миттєва подача",
      ingredients: ["Французьке вершкове масло екстра класу", "Стручкова ваніль Мадагаскар", "Авторське листкове тісто за старовинним рецептом"],
      image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "cheesecake-san-sebastian",
      name: "San Sebastian Basque Cheesecake",
      ukrName: "Сан-Себастьян Чізкейк",
      price: 160,
      category: "dessert",
      description: "Basque burnt cheesecake with rich caramelized exterior and cream soft custard-like heart.",
      ukrDescription: "Карамелізований баскський палений чізкейк з обпаленою скоринкою та неймовірно тягучою, кремовою ніжною начинкою.",
      rating: 5.0,
      badge: "Бестселер",
      prepTime: "Миттєва подача",
      ingredients: ["Вершковий сир преміум", "Органічні свіжі вершки", "Яйця вільного випасу"],
      image: "https://images.unsplash.com/photo-1524351199679-46cddf530c04?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "pistachio-tart",
      name: "Handcrafted Pistachio Praline Tart",
      ukrName: "Фісташковий Тарт з Праліне",
      price: 260,
      category: "dessert",
      description: "Delicate sablée shell filled with handcrafted raw pistachio paste, layered with roasted crunchy praline, finished with gold cream.",
      ukrDescription: "Ніжна пісочна основа, наповнена натуральним фісташковим праліне та оксамитовим кремом із обсмажених сицилійських фісташок.",
      rating: 5.0,
      badge: "Шеф-Спешел",
      prepTime: "Миттєва подача",
      ingredients: ["Подрібнені сицилійські фісташки", "Ганаш з білого шоколаду", "Масляна пісочна основа Sablée"],
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "truffle-croissant",
      name: "Warm Black Truffle & Brie Croissant",
      ukrName: "Круасан з Чорним Трюфелем та Брі",
      price: 320,
      category: "savoury",
      description: "Baked daily golden-brown French croissant stuffed with warm, melting triple-cream Brie cheese, wild black truffle honey paste.",
      ukrDescription: "Щоденно випечений гарячий французький круасан зі славним сиром Брі, трюфельною пастою та диким ароматним медом.",
      rating: 4.9,
      badge: "Гастрономія",
      prepTime: "8 хв",
      ingredients: ["Круасан на маслі французької рецептури", "Висвітлений сир Брі", "Трюфельна паста", "Дикий мед"],
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "salmon-avocado-tartine",
      name: "King Salmon & Dill Gel Tartine",
      ukrName: "Тартин з Диким Лососем та Авокадо",
      price: 380,
      category: "savoury",
      description: "Artisanal sourdough spread with rich whipped avocado cream, crowned with premium cured wild salmon, pickled radish and dill blossom.",
      ukrDescription: "Крафтовий темний хліб на заквасці з кремом з авокадо, слабосолоним диким лососем, маринованим редисом та свіжим кропом.",
      rating: 4.8,
      prepTime: "10 хв",
      ingredients: ["Житній спельтовий хліб на заквасці", "Дикий слабосолоний лосось", "Стигле авокадо Хасс", "Мікрозелень"],
      image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const filteredMenuItems = currentMenuCategory === "all" 
    ? menuItems 
    : menuItems.filter(item => item.category === currentMenuCategory);

  // Testimonials Array - Actual with Google Review insights combined
  const testimonials = [
    {
      author: "Олена Сохацька",
      role: "Місцевий Експерт",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
      stars: 5,
      date: "2 місяці тому",
      textUkr: "Дуже смачна кава і з любовʼю зроблені десерти, це відчувається зразу як скуштуєш . Я вперше була у цьому закладі і обовʼязково повернусь на каву ! Дуже приємне місце !",
      textEng: "Incredibly delicious coffee and desserts made with genuine love - you feel it instantly with the first bite. My first time here and I'll absolutely return! Truly pleasant and atmospheric luxury spot."
    },
    {
      author: "Олександр Галдзіцький",
      role: "Постійний Гість",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
      stars: 5,
      date: "3 місяці тому",
      textUkr: "Заклад гарний та з прекрасною кухнею і баром. Дизайн інтер'єру просто вражає — справді преміальний рівень. Кухня і десерти це окремий витвір мистецтва. Минулого разу обслуговування зранку здалося трохи повільним, але смак і атмосфера перекривають усе на 100%. Краще місце в Івано-Франківську!",
      textEng: "The establishment is gorgeous with an outstanding kitchen and premium bar. The interior design is spectacular — feels like high fashion. Every dessert is a masterpiece structure. Coffee is top tier. Easily the best spot in Ivano-Frankivsk."
    },
    {
      author: "Юлія Романова",
      role: "Гастронорецензент",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      stars: 5,
      date: "1 місяць тому",
      textUkr: "Кімбо — це не просто затишна кав'ярня, це місце високої гастрономічної культури. Тонкі шари їхнього Наполеона — це вершина кондитерської майстерності. Моя оцінка однозначно 5 із 5 за безкомпромісну якість сировини.",
      textEng: "Kimbo is not just a cozy coffee shop, but a destination of high culinary standards. The fragile layers of their Napoleon represent pastry perfectionism. High quality butter and beans show clearly in every taste."
    }
  ];

  // Map Statistics
  const stats = [
    { label: "Рейтинг Google", value: "4.8", detail: "48 підтверджених відгуків експертів", icon: Star },
    { label: "Середній Чек", value: "200-400 ₴", detail: "На гостя для преміального задоволення", icon: Award },
    { label: "Свіжа Випічка", value: "256 Шарів", detail: "Кондитерська точність та натуральне масло", icon: Flame },
    { label: "Рівень Любові", value: "99.4%", detail: "Бездоганно проведені моменти гостей", icon: Heart }
  ];

  // Image Grid Showcase (Immersive Visuals)
  const experienceGallery = [
    {
      id: "gal1",
      url: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80",
      title: "Мистецтво Обсмажування",
      subtitle: "Ретельний добір та професійний пролив"
    },
    {
      id: "gal2",
      url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
      title: "Випікання Наполеона",
      subtitle: "Справжній кондитерський перфекціонізм"
    },
    {
      id: "gal3",
      url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
      title: "Естетика Кімбо",
      subtitle: "Дорогий чорний мінімалізм"
    },
    {
      id: "gal4",
      url: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80",
      title: "Магія Еспресо",
      subtitle: "Ідеальна глянцева шовковиста пінка"
    },
    {
      id: "gal5",
      url: "https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=800&q=80",
      title: "Майстерність Бариста",
      subtitle: "Професіонали своєї справи"
    },
    {
      id: "gal6",
      url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
      title: "Емоції та Ритуали",
      subtitle: "Місце, де час приємно сповільнює рух"
    }
  ];

  // Auto Scroll chat to bottom with delay to ensure rendering
  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatHistory, aiTyping]);

  // Handle AI Host Submit Chat
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      text: chatMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatHistory(prev => [...prev, userMsg]);
    const promptToSend = chatMessage;
    setChatMessage("");
    setAiTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: promptToSend,
          history: chatHistory.map(h => ({ role: h.role, text: h.text }))
        })
      });

      if (!response.ok) {
        throw new Error("Failed to communicate with the host.");
      }

      const data = await response.json();
      
      const hostMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "model",
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatHistory(prev => [...prev, hostMsg]);
    } catch (error) {
      console.error("AI chat error:", error);
      const hostErrorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "model",
        text: "I apologize. The warmth of our atmosphere momentarily overwhelmed our connectivity. Rest assured, our legendary Napoleon cake awaits your presence. Let me know if I can guide your taste preferences further.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatHistory(prev => [...prev, hostErrorMsg]);
    } finally {
      setAiTyping(false);
    }
  };

  // Pre-selected AI Prompts Click
  const handlePredefinedAiQuery = (query: string) => {
    setChatMessage(query);
  };

  // Handle Table Reservation Submit
  const handleReservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reserveName || !reservePhone || !reserveDate || !reserveTime) return;

    setIsReserving(true);

    setTimeout(() => {
      const reservationObj: Reservation = {
        id: "KMB-" + Math.floor(1000 + Math.random() * 9000),
        name: reserveName,
        phone: reservePhone,
        date: reserveDate,
        time: reserveTime,
        guests: reserveGuests,
        specialRequests: reserveNotes
      };

      localStorage.setItem("kimbo_reservation", JSON.stringify(reservationObj));
      setReservationSuccess(reservationObj);
      setIsReserving(false);
    }, 1500);
  };

  // Clear Booking
  const cancelBooking = () => {
    localStorage.removeItem("kimbo_reservation");
    setReservationSuccess(null);
    setReserveName("");
    setReservePhone("");
    setReserveDate("");
    setReserveTime("");
  };

  return (
    <div className="bg-luxury-dark text-gold-light min-h-screen font-sans selection:bg-gold-accent selection:text-black antialiased relative">
      
      {/* Decorative Atmosphere Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gold-dark/10 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute top-1/2 right-10 w-[600px] h-[600px] bg-gold-accent/5 rounded-full blur-[180px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] right-1/4 w-[400px] h-[400px] bg-gold-dark/10 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* STICKY NAVIGATION HEADER */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-luxury-dark/70 border-b border-gold-accent/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Brand Logo */}
          <a href="#hero" className="flex items-center space-x-2.5 group">
            <span className="w-9 h-9 border border-gold-accent/40 rounded-full flex items-center justify-between p-1 shadow-[0_0_10px_rgba(193,154,107,0.15)] group-hover:border-gold-accent transition-colors duration-300">
              <span className="w-full h-full bg-gold-accent/25 rounded-full flex items-center justify-center text-[11px] font-bold text-gold-bright group-hover:bg-gold-accent/45 transition-colors duration-300">К</span>
            </span>
            <span className="text-2xl font-bold font-display tracking-[0.2em] text-gold-light group-hover:text-gold-accent transition-colors duration-300">КІМБО</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-7">
            {[
              { id: "about", label: "Про Нас" },
              { id: "curated-menu", label: "Меню" },
              { id: "experience", label: "Емоції" },
              { id: "why-us", label: "Чому Ми" },
              { id: "testimonials", label: "Відгуки" },
              { id: "contact", label: "Контакти" }
            ].map(link => (
              <a 
                key={link.id} 
                href={`#${link.id}`} 
                className={`text-sm tracking-wider uppercase font-medium hover:text-gold-accent transition-colors duration-200 relative py-1 ${activeSection === link.id ? "text-gold-accent" : "text-gold-light/60"}`}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.span 
                    layoutId="activeNavIndicator" 
                    className="absolute bottom-0 left-0 w-full h-[1px] bg-gold-accent"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Nav CTAs */}
          <div className="hidden md:flex items-center space-x-4">
            <button 
              onClick={() => setChatOpen(true)}
              className="px-4 py-2 text-xs uppercase tracking-widest text-gold-accent border border-gold-accent/30 rounded-full bg-transparent hover:bg-gold-accent/10 hover:border-gold-accent transition-all duration-300 flex items-center space-x-2 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Гість</span>
            </button>
            <a 
              href="#booking" 
              className="px-5 py-2.5 text-xs font-semibold uppercase tracking-widest bg-gold-accent hover:bg-gold-bright text-luxury-dark rounded-full shadow-[0_4px_15px_rgba(193,154,107,0.2)] hover:shadow-[0_4px_20px_rgba(229,193,88,0.3)] duration-300 transformation hover:-translate-y-0.5"
            >
              Резерв Столу
            </a>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden flex items-center space-x-3">
            <button 
              onClick={() => setChatOpen(true)}
              className="p-2 border border-gold-accent/20 rounded-full bg-luxury-beige text-gold-accent hover:border-gold-accent/50 transition-colors"
              aria-label="AI Concierge"
            >
              <Sparkles className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="p-2.5 text-gold-light hover:text-gold-accent transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

        </div>
      </header>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="fixed right-0 top-0 h-full w-[280px] bg-luxury-beige sm:w-[320px] z-50 p-8 shadow-2xl flex flex-col border-l border-gold-accent/15"
            >
              <div className="flex justify-between items-center mb-10">
                <span className="text-lg font-bold font-display tracking-widest text-gold-accent">КІМБО</span>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 border border-gold-accent/10 rounded-full hover:border-gold-accent/30 text-gold-light/60 hover:text-gold-accent"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col space-y-6 flex-1">
                {[
                  { id: "about", label: "Про Нас" },
                  { id: "curated-menu", label: "Меню" },
                  { id: "experience", label: "Емоції" },
                  { id: "why-us", label: "Чому Ми" },
                  { id: "testimonials", label: "Відгуки" },
                  { id: "contact", label: "Контакти" }
                ].map(link => (
                  <a 
                    key={link.id} 
                    href={`#${link.id}`} 
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-light tracking-widest hover:text-gold-accent transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="space-y-4 pt-10 border-t border-gold-accent/10">
                <button 
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setChatOpen(true);
                  }}
                  className="w-full py-3 border border-gold-accent/30 rounded-full text-gold-accent uppercase tracking-widest text-xs flex items-center justify-center space-x-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>AI Консьєрж</span>
                </button>
                <a 
                  href="#booking"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-center w-full py-3 bg-gold-accent text-luxury-dark uppercase tracking-widest text-xs font-bold rounded-full"
                >
                  Забронювати стіл
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        
        {/* Background Cinematic Image w/ Parallax and overlays Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-luxury-dark/90 via-luxury-dark/70 to-luxury-dark/95 z-10" />
          <motion.img 
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 15, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1600&q=80" 
            alt="Kimbo Premium Coffee and Ambience" 
            className="w-full h-full object-cover object-center scale-105"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Content */}
        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-8 flex items-center space-x-2 px-4 py-1.5 border border-gold-accent/20 rounded-full bg-luxury-dark/60 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold-accent animate-pulse" />
            <span className="text-[11px] uppercase tracking-[0.3em] font-medium text-gold-accent">Ексклюзивний Клас Гастрономії</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.2 }}
            className="text-4xl sm:text-6xl md:text-8xl font-light font-serif tracking-tight text-white leading-[1.1] mb-8"
          >
            Більше Ніж Кава — <br className="hidden sm:inline"/>
            <span className="font-serif italic font-normal text-gold-accent bg-clip-text text-transparent bg-gradient-to-r from-gold-accent via-gold-bright to-gold-accent">Преміальний Досвід</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="text-base sm:text-lg md:text-xl font-light text-gold-light/70 max-w-2xl mb-12 leading-relaxed"
          >
            Івано-Франківськ, вулиця Незалежності 10А. <br className="sm:hidden" /> У закладі панує атмосфера розкоші, досконалості та щирості, де кожна деталь створена для вашої емоційної гармонії.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          >
            <a 
              href="#booking"
              className="w-full sm:w-auto px-8 py-4 bg-gold-accent hover:bg-gold-bright text-luxury-dark text-xs uppercase tracking-widest font-bold rounded-full transition-all duration-300 shadow-[0_10px_30px_rgba(193,154,107,0.3)] hover:shadow-[0_10px_35px_rgba(229,193,88,0.4)] transform hover:-translate-y-0.5"
            >
              Забронювати Візит
            </a>
            <button 
              onClick={() => setChatOpen(true)}
              className="w-full sm:w-auto px-8 py-4 border border-gold-light/20 hover:border-gold-accent rounded-full text-xs uppercase tracking-widest font-semibold bg-luxury-dark/40 backdrop-blur-md hover:bg-gold-accent/10 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-accent" />
              <span>Порадитися з AI Хостом</span>
            </button>
          </motion.div>

          {/* Social Proof Badges Row */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1 }}
            className="mt-20 flex flex-wrap justify-center items-center gap-x-10 gap-y-4 pt-8 border-t border-gold-light/10 w-full max-w-4xl text-gold-light/60 text-xs"
          >
            <div className="flex items-center space-x-2.5">
              <span className="text-white font-bold text-sm">4.8</span>
              <div className="flex text-gold-bright">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span>Google Оцінка (48 відгуків)</span>
            </div>
            <div className="h-4 w-[1px] bg-gold-light/10 hidden md:block" />
            <div className="flex items-center space-x-2">
              <Check className="w-4 h-4 text-gold-accent" />
              <span>Їжа в закладі</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-4 h-4 text-gold-accent" />
              <span>Замовлення з вулиці</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-4 h-4 text-gold-accent" />
              <span>Доставка по місту</span>
            </div>
          </motion.div>

        </div>

        {/* Floating scroll down element */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 hidden sm:block">
          <a href="#about" className="flex flex-col items-center space-y-2 opacity-50 hover:opacity-100 transition-opacity duration-300">
            <span className="text-[10px] tracking-[0.2em] uppercase font-light text-gold-light/40">Гортати вниз</span>
            <span className="w-5 h-8 border border-gold-light/30 rounded-full flex items-start justify-center p-1.5">
              <span className="w-1 h-1.5 bg-gold-accent rounded-full animate-bounce" />
            </span>
          </a>
        </div>
      </section>

      {/* STATISTICS & TRUST GRID */}
      <section className="bg-luxury-beige py-16 border-y border-gold-accent/10 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col p-6 rounded-2xl border border-gold-accent/5 bg-luxury-dark/40 backdrop-blur-sm relative overflow-hidden group hover:border-gold-accent/20 transition-all duration-300">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                  <stat.icon className="w-12 h-12 text-gold-accent" />
                </div>
                <span className="text-3xl sm:text-4xl font-display font-medium text-gold-bright mb-1 tracking-tight">{stat.value}</span>
                <span className="text-sm font-semibold tracking-wide text-gold-light mb-1.5">{stat.label}</span>
                <span className="text-xs text-gold-light/50 font-light">{stat.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / STORYTELLING SECTION */}
      <section id="about" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Column / 2 Overlay Images representing luxury */}
            <div className="lg:col-span-5 relative h-[480px] sm:h-[540px]">
              <div className="absolute top-0 left-0 w-[80%] h-[85%] rounded-3xl overflow-hidden border border-gold-accent/10 shadow-2xl z-10 transition-transform duration-500 hover:scale-[1.02]">
                <img 
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80" 
                  alt="Cozy elegant interior" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-[70%] h-[70%] rounded-3xl overflow-hidden border border-gold-accent/20 shadow-2xl z-20 transition-transform duration-500 hover:scale-[1.03] bg-luxury-dark">
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark/60 to-transparent z-10" />
                <img 
                  src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=80" 
                  alt="Crafting desserts with premium precision" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Embedded dynamic feature overlay box */}
                <div className="absolute bottom-5 left-5 right-5 z-20 bg-luxury-dark/90 backdrop-blur-md p-4 rounded-xl border border-gold-accent/20">
                  <div className="flex items-center space-x-2">
                    <Award className="w-4 h-4 text-gold-bright" />
                    <span className="text-[10px] uppercase tracking-widest font-semibold text-gold-bright">Наполеон преміум</span>
                  </div>
                  <p className="text-[11px] text-gold-light/80 mt-1 font-light italic">«Кожен шматочок дарує відчуття абсолютної любові та ніжності, бо зроблено професіоналами.»</p>
                </div>
              </div>
            </div>

            {/* Content Story Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              
              <div className="flex items-center space-x-2 mb-6 text-gold-accent">
                <div className="h-[1px] w-8 bg-gold-accent" />
                <span className="text-[11px] uppercase tracking-[0.3em] font-medium font-display">Маніфест Смаку та Емоцій</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-serif font-light tracking-tight text-white leading-tight mb-8">
                Любов у Кожній Деталі — <br />
                <span className="font-serif italic text-gold-accent">Десерти, Які Співають</span>
              </h2>

              <div className="space-y-6 text-gold-light/75 font-light text-base leading-relaxed">
                <p>
                  Ласкаво просимо в <strong className="font-bold text-white">Кімбо</strong> — винятковий куточок гастрономії та спокою в самому серці Івано-Франківська. Наша філософія проста і складна водночас: ми прагнемо безкомпромісної досконалості в усьому. Ми не граємо в компроміси, коли йдеться про якість вершкового масла, походження кавових зерен чи професіоналізм нашої команди.
                </p>
                <p>
                  Саме тому наші десерти, зокрема легендарний <strong className="text-gold-bright font-medium">Наполеон</strong>, викликають такі щирі відгуки — це ретельно відшліфоване кондитерське мистецтво, засноване на класичній французькій методології. У нас ви знайдете не просто напій, а затишну гавань, де ваша ранкова чашка кави стає прекрасним початком розкішного дня.
                </p>
                <div className="pt-4 border-t border-gold-accent/10 flex flex-col sm:flex-row gap-6">
                  <div>
                    <span className="block font-display text-white font-medium text-sm uppercase tracking-wider mb-1">Зроблено з Любов'ю</span>
                    <span className="text-xs text-gold-light/50">Рецепти, де інгредієнти поєднуються з душею надихаючого шеф-кухаря.</span>
                  </div>
                  <div>
                    <span className="block font-display text-white font-medium text-sm uppercase tracking-wider mb-1">Абсолютний Затишок</span>
                    <span className="text-xs text-gold-light/50">Сучасний архітектурний інтер'єр у стилі дорогого мінімалізму та приглушеного світла.</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* CURATED PREMIUM MENU */}
      <section id="curated-menu" className="py-24 bg-luxury-beige border-y border-gold-accent/15 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col items-center text-center mb-16">
            <div className="flex items-center space-x-2 mb-4 text-gold-accent">
              <Sparkles className="w-3.5 h-3.5 text-gold-accent" />
              <span className="text-[11px] uppercase tracking-[0.3em] font-medium font-display">Елітні Смакові Поєднання</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-light text-white tracking-tight leading-tight">
              Наше Кур'єте Меню
            </h2>
            <p className="text-sm font-light text-gold-light/60 mt-4 max-w-xl leading-relaxed">
              Відкрийте для себе досконало збалансовані шедеври, створені з найкращих фермерських інгредієнтів преміум класу.
            </p>

            {/* Filtering Navigation Row with Standalone Subpage Routing */}
            <div className="flex flex-wrap justify-center gap-3 mt-10 p-1.5 bg-luxury-dark/30 rounded-full border border-gold-accent/10 backdrop-blur-sm max-w-2xl mx-auto">
              {[
                { id: "all", label: "Усе Меню", path: "/menu" },
                { id: "coffee", label: "Specialty Напої", path: "/drinks" },
                { id: "dessert", label: "Вишукані Десерти", path: "/desserts" },
                { id: "savoury", label: "Солоні Страви", path: "/savoury" }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => navigateTo(cat.path)}
                  className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-widest font-medium transition-all duration-300 relative cursor-pointer ${
                    currentMenuCategory === cat.id 
                      ? "bg-gold-accent text-luxury-dark shadow-lg font-bold" 
                      : "hover:bg-gold-accent/10 hover:text-white text-gold-light/70"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

          </div>

          {/* Menu Items Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredMenuItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  onClick={() => setSelectedMenuItem(item)}
                  className="bg-luxury-dark/90 rounded-2xl p-5 border border-gold-accent/5 hover:border-gold-accent/20 hover:shadow-[0_15px_40px_rgba(0,0,0,0.6)] transform hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    {/* Visual Photo Block with luxury scale transitions */}
                    <div className="relative h-52 rounded-xl overflow-hidden mb-5 border border-gold-accent/10">
                      <img 
                        src={item.image} 
                        alt={item.ukrName} 
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark/90 via-transparent to-transparent opacity-90" />
                      
                      {item.badge ? (
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-gold-accent/90 backdrop-blur-sm text-[9px] text-luxury-dark uppercase tracking-widest font-bold font-display shadow-md">
                          {item.badge}
                        </span>
                      ) : (
                        <span className="absolute top-3 left-3 px-2 py-1 rounded bg-luxury-dark/95 backdrop-blur-md border border-gold-accent/20 text-[9px] text-gold-light/60 uppercase tracking-widest font-light">
                          Кімбо
                        </span>
                      )}

                      {/* Floating rating badge */}
                      <div className="absolute top-3 right-3 flex items-center space-x-1.5 bg-luxury-dark/90 backdrop-blur-md border border-gold-accent/15 px-2.5 py-1 rounded-full text-gold-bright text-[11px] font-medium font-sans">
                        <Star className="w-3 h-3 fill-current text-gold-accent" />
                        <span>{item.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    <h3 className="text-xl font-display font-medium text-white tracking-wide group-hover:text-gold-bright transition-colors duration-200">
                      {item.ukrName}
                    </h3>
                    <p className="text-xs text-gold-light/40 font-mono tracking-wider mt-0.5 uppercase">
                      {item.name}
                    </p>

                    <p className="text-sm font-light text-gold-light/65 mt-4 line-clamp-2 leading-relaxed h-11">
                      {item.ukrDescription}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gold-light/5 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gold-light/40 block uppercase tracking-wider">Вартість</span>
                      <span className="text-2xl font-display font-semibold text-gold-bright">{item.price} ₴</span>
                    </div>
                    <button className="h-9 px-4 rounded-full border border-gold-accent/20 group-hover:bg-gold-accent group-hover:text-luxury-dark text-gold-bright flex items-center space-x-1.5 duration-300 text-xs uppercase tracking-widest transition-all cursor-pointer">
                      <span>Деталі</span>
                      <ChevronRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 duration-200" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Special Conversion Feature: Live Taste Matchmaker Chat Desk call */}
          <div className="mt-16 bg-luxury-dark rounded-3xl p-8 border border-gold-accent/15 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-[300px] h-[100px] bg-gold-accent/5 rounded-full blur-[80px] pointer-events-none" />
            <div className="z-10 flex items-center space-x-4">
              <span className="w-12 h-12 bg-gold-accent/10 border border-gold-accent/30 rounded-full flex items-center justify-center text-gold-bright animate-bounce">
                <Sparkles className="w-6 h-6" />
              </span>
              <div>
                <h4 className="text-lg font-display text-white font-medium">Шукаєте бездоганну пару до кави?</h4>
                <p className="text-xs text-gold-light/65 mt-0.5 leading-relaxed font-light">Наш розумний AI хост миттєво порадить десерт під ваш сьогоднішній настрій та тип улюбленого кавового зерна.</p>
              </div>
            </div>
            <button 
              onClick={() => {
                setChatOpen(true);
                handlePredefinedAiQuery("Допоможи мені підібрати десерт під мій настрій!");
              }}
              className="z-10 w-full md:w-auto px-6 py-3 bg-luxury-beige border border-gold-accent/40 rounded-full hover:border-gold-accent text-gold-accent hover:text-white uppercase tracking-widest text-xs font-bold transition-all duration-300 cursor-pointer text-center"
            >
              Підібрати у чаті
            </button>
          </div>

        </div>
      </section>

      {/* DYNAMIC ITEM DETAIL MODAL */}
      <AnimatePresence>
        {selectedMenuItem && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMenuItem(null)}
              className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-x-4 top-[8%] bottom-[8%] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[640px] md:h-auto md:max-h-[84vh] bg-luxury-beige rounded-3xl border border-gold-accent/25 overflow-y-auto p-0 z-50 flex flex-col justify-between shadow-2xl"
            >
              <div className="relative">
                {/* Full visual high-res header image inside modal */}
                <div className="relative h-64 md:h-72 w-full overflow-hidden border-b border-gold-accent/15">
                  <img 
                    src={selectedMenuItem.image} 
                    alt={selectedMenuItem.ukrName} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-beige via-transparent to-black/50" />
                  
                  {/* Absolute positioning of close button and catalog title info */}
                  <button 
                    onClick={() => setSelectedMenuItem(null)}
                    className="absolute top-5 right-5 p-2 bg-black/50 backdrop-blur-md border border-white/10 hover:border-gold-accent rounded-full text-white hover:text-gold-accent transition-colors duration-200 cursor-pointer z-20"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="absolute bottom-6 left-8 right-8 text-left">
                    <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-gold-bright block mb-1">
                      {selectedMenuItem.category.toUpperCase()} &bull; КІМБО ПРЕМІУМІТ
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-display font-medium text-white tracking-wide">
                      {selectedMenuItem.ukrName}
                    </h2>
                    <h3 className="text-xs text-gold-light/60 font-mono uppercase tracking-wider mt-0.5">
                      {selectedMenuItem.name}
                    </h3>
                  </div>
                </div>

                {/* Modal main detailed body */}
                <div className="p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 leading-relaxed mb-6">
                    <div>
                      <span className="text-xs text-gold-light/40 block mb-1 uppercase tracking-wider font-semibold">Повний Опис</span>
                      <p className="text-sm text-gold-light/85 leading-relaxed font-light">
                        {selectedMenuItem.ukrDescription}
                      </p>
                      <p className="text-xs text-gold-light/50 italic font-light mt-3 leading-relaxed">
                        {selectedMenuItem.description}
                      </p>
                    </div>
                    <div className="bg-luxury-dark/40 rounded-2xl p-4 border border-gold-accent/10 flex flex-col justify-center">
                      <span className="text-xs text-gold-light/40 block mb-3 uppercase tracking-wider font-semibold">Характеристики</span>
                      <div className="space-y-2.5 text-xs">
                        <div className="flex justify-between border-b border-gold-light/5 pb-1.5">
                          <span className="text-gold-light/50">Час приготування</span>
                          <span className="text-gold-light font-medium">{selectedMenuItem.prepTime}</span>
                        </div>
                        <div className="flex justify-between border-b border-gold-light/5 pb-1.5">
                          <span className="text-gold-light/50">Оцінка гурманів</span>
                          <span className="text-gold-bright flex items-center space-x-1 font-semibold">
                            <Star className="w-3 h-3 fill-current inline-block mr-0.5 text-gold-accent" />
                            <span>{selectedMenuItem.rating} / 5.0</span>
                          </span>
                        </div>
                        <div className="flex justify-between pt-1">
                          <span className="text-gold-light/50">Статус</span>
                          <span className="text-emerald-400 font-semibold flex items-center space-x-1">
                            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                            <span>Готується наживо</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <span className="text-xs text-gold-light/40 block mb-3 font-semibold tracking-wider uppercase">Професійні Компоненти</span>
                    <div className="flex flex-wrap gap-2">
                      {selectedMenuItem.ingredients.map((ing, i) => (
                        <span key={i} className="px-3 py-1.5 bg-luxury-dark/60 rounded-full text-xs text-gold-light/80 border border-gold-accent/10 font-light">
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

              <div className="px-8 pb-8 pt-6 border-t border-gold-light/10 bg-luxury-dark/10 flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div>
                  <span className="text-[10px] text-gold-light/40 block uppercase tracking-wider">Фіксована Вартість</span>
                  <span className="text-3xl font-display font-semibold text-gold-bright">{selectedMenuItem.price} ₴</span>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  <a 
                    href="#booking"
                    onClick={() => setSelectedMenuItem(null)}
                    className="w-full sm:w-auto text-center px-6 py-3 bg-gold-accent hover:bg-gold-bright text-luxury-dark text-xs uppercase tracking-widest font-bold rounded-full transition-all duration-300 shadow-md cursor-pointer"
                  >
                    Замовити на стіл
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* GALLERY / EXPERIENCE IN SECTIONS */}
      <section id="experience" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div>
              <div className="flex items-center space-x-2 mb-4 text-gold-accent">
                <div className="h-[1px] w-6 bg-gold-accent" />
                <span className="text-[11px] uppercase tracking-[0.3em] font-medium font-display">Візуальний та тактильний світ</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-serif font-light text-white tracking-tight">
                Розкіш Наших Емоцій
              </h2>
            </div>
            <p className="text-sm font-light text-gold-light/65 max-w-md leading-relaxed">
              Кожна подача — це перформанс, кожен куток закладу Кімбо створений інстаграмівським, уособлюючи зразок затишку і вишуканості в Івано-Франківську.
            </p>
          </div>

          {/* Cinematic Gallery Image Grid inside a stunning layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {experienceGallery.map((img) => (
              <div 
                key={img.id}
                className="group relative h-[300px] rounded-3xl overflow-hidden border border-gold-accent/15 hover:border-gold-accent/40 bg-luxury-dark shadow-lg cursor-pointer transform hover:scale-[1.01] transition-all duration-300"
              >
                {/* Background image */}
                <img 
                  src={img.url} 
                  alt={img.title}
                  className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                
                {/* Content over image */}
                <div className="absolute bottom-0 left-0 w-full p-6 z-15 flex items-end justify-between transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-gold-accent block mb-1">{img.subtitle}</span>
                    <h3 className="text-lg font-display text-white font-medium">{img.title}</h3>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-luxury-beige/95 border border-gold-accent/25 flex items-center justify-center text-gold-bright opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* WHY CHOOSE US (Conversion focused & detailed value propositions) */}
      <section id="why-us" className="py-24 bg-luxury-beige border-y border-gold-accent/15 relative z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center mb-16">
            <span className="text-[11px] uppercase tracking-[0.3em] font-medium text-gold-accent font-display block mb-3">Наші Ключові Стандарти</span>
            <h2 className="text-3xl sm:text-5xl font-serif font-light text-white tracking-tight">Чому Кімбо — Твій Улюблений Оазис</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <div className="p-8 rounded-3xl bg-luxury-dark/95 border border-gold-accent/5 hover:border-gold-accent/20 transition-all duration-300 flex flex-col justify-between">
              <div>
                <span className="w-10 h-10 rounded-xl bg-gold-accent/10 border border-gold-accent/30 flex items-center justify-center text-gold-bright mb-6">
                  <Star className="w-5 h-5" />
                </span>
                <h3 className="text-xl font-display text-white font-medium mb-3">Безкомпромісна Якість</h3>
                <p className="text-sm text-gold-light/65 leading-relaxed font-light">
                  Використовуємо кавовий зерновий specialty сорт 100% арабіки, а також преміальне вершкове масло екстра класу від перевірених фермерських господарств. Ніяких дешевих замінників або рослинних жирів.
                </p>
              </div>
              <span className="text-[11px] text-gold-bright uppercase tracking-widest font-bold mt-6 inline-block">Flawless Ingredients</span>
            </div>

            <div className="p-8 rounded-3xl bg-luxury-dark/95 border border-gold-accent/5 hover:border-gold-accent/20 transition-all duration-300 flex flex-col justify-between">
              <div>
                <span className="w-10 h-10 rounded-xl bg-gold-accent/10 border border-gold-accent/30 flex items-center justify-center text-gold-bright mb-6">
                  <Clock className="w-5 h-5" />
                </span>
                <h3 className="text-xl font-display text-white font-medium mb-3">Випікання за Любов'ю</h3>
                <p className="text-sm text-gold-light/65 leading-relaxed font-light">
                  Наші кондитери прокидаються до сходу сонця, щоб ви відчули крихкість тонких шарів тіста та вершкові пахощі свіжого заварного крему саме тоді, коли замовляєте десерт до чашки кави.
                </p>
              </div>
              <span className="text-[11px] text-gold-bright uppercase tracking-widest font-bold mt-6 inline-block">French Baking Legacy</span>
            </div>

            <div className="p-8 rounded-3xl bg-luxury-dark/95 border border-gold-accent/5 hover:border-gold-accent/20 transition-all duration-300 flex flex-col justify-between">
              <div>
                <span className="w-10 h-10 rounded-xl bg-gold-accent/10 border border-gold-accent/30 flex items-center justify-center text-gold-bright mb-6">
                  <Users className="w-5 h-5" />
                </span>
                <h3 className="text-xl font-display text-white font-medium mb-3">Професійне Прийняття</h3>
                <p className="text-sm text-gold-light/65 leading-relaxed font-light">
                  Кімбо пишається індивідуальним підходом до кожного гостя. Ми прислухалися до ваших побажань і оновили систему обслуговування — тепер вона така ж прецизійна, бездоганна та уважна, як і наші рецепти.
                </p>
              </div>
              <span className="text-[11px] text-gold-bright uppercase tracking-widest font-bold mt-6 inline-block">Elevated Hospitality</span>
            </div>

          </div>

        </div>
      </section>

      {/* TESTIMONIALS SLIDER SECTION */}
      <section id="testimonials" className="py-24 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center">
          
          <div className="flex justify-center items-center mb-6 text-gold-accent">
            <Star className="w-4 h-4 fill-current text-gold-bright mr-1" />
            <Star className="w-4 h-4 fill-current text-gold-bright mr-1" />
            <Star className="w-4 h-4 fill-current text-gold-bright mr-1" />
            <span className="text-xs uppercase font-mono tracking-widest text-gold-light/50 ml-2">Відгуки Експертів та Гостей</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif text-white tracking-tight leading-tight mb-12">
            Слово Нашим Шанувальникам
          </h2>

          <div className="relative min-h-[300px] flex items-center justify-center">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonialIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="bg-luxury-beige rounded-3xl border border-gold-accent/15 p-8 sm:p-12 shadow-2xl relative"
              >
                {/* Large quote design icon symbol */}
                <span className="absolute -top-7 left-10 text-8xl text-gold-accent/10 font-serif leading-none select-none">“</span>
                
                {/* Localized Content */}
                <blockquote className="text-lg sm:text-xl font-serif italic text-white/90 leading-relaxed mb-6 font-light">
                  «{testimonials[currentTestimonialIndex].textUkr}»
                </blockquote>
                <blockquote className="text-xs text-gold-light/50 leading-relaxed max-w-2xl mx-auto mb-8 font-light">
                  "{testimonials[currentTestimonialIndex].textEng}"
                </blockquote>

                <div className="flex items-center justify-center space-x-4">
                  <img 
                    src={testimonials[currentTestimonialIndex].avatar} 
                    alt={testimonials[currentTestimonialIndex].author} 
                    className="w-12 h-12 rounded-full border border-gold-accent/30 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="text-left">
                    <cite className="not-italic text-sm font-semibold text-gold-bright block">{testimonials[currentTestimonialIndex].author}</cite>
                    <span className="text-xs text-gold-light/40 block">{testimonials[currentTestimonialIndex].role} &bull; {testimonials[currentTestimonialIndex].date}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>

          {/* Testimonial slider navigation dots and buttons */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button 
              onClick={() => setCurrentTestimonialIndex(prev => (prev - 1 + testimonials.length) % testimonials.length)}
              className="p-2 bg-luxury-beige border border-gold-accent/10 hover:border-gold-accent/45 rounded-full text-gold-light hover:text-white transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentTestimonialIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${idx === currentTestimonialIndex ? "bg-gold-accent w-6" : "bg-gold-light/20"}`}
                />
              ))}
            </div>
            <button 
              onClick={() => setCurrentTestimonialIndex(prev => (prev + 1) % testimonials.length)}
              className="p-2 bg-luxury-beige border border-gold-accent/10 hover:border-gold-accent/45 rounded-full text-gold-light hover:text-white transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-14 inline-flex items-center space-x-3 text-xs bg-luxury-dark px-5 py-2.5 rounded-full border border-gold-accent/10 hover:border-gold-accent/20">
            <ThumbsUp className="w-4 h-4 text-gold-bright" />
            <span className="text-gold-light/65">Ми завжди намагаємось виправдати довіру на максимум!</span>
          </div>

        </div>
      </section>

      {/* CONVERSION RESERVATION FORM BOX */}
      <section id="booking" className="py-24 bg-luxury-beige border-y border-gold-accent/15 relative z-10 overflow-hidden">
        
        {/* Floating background design elements */}
        <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-gold-dark/5 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-[250px] h-[250px] bg-gold-accent/5 rounded-full blur-[70px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-luxury-dark/95 border border-gold-accent/15 rounded-3xl p-8 sm:p-12 shadow-2xl relative z-10">
            
            <AnimatePresence mode="wait">
              {!reservationSuccess ? (
                <motion.div
                  key="booking-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="text-center mb-10">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-gold-accent block mb-2">&bull; Замовлення досвіду Кімбо &bull;</span>
                    <h2 className="text-2xl sm:text-4xl font-serif text-white tracking-tight">Резерв Столу Онлайн</h2>
                    <p className="text-xs text-gold-light/50 mt-2 font-light">Він миттєво підтверджується. Ніяких зайвих дзвінків чи очікування. Відчинено з 10:00 до 22:00.</p>
                  </div>

                  <form onSubmit={handleReservation} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Name input */}
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-gold-light/60 font-medium mb-2 font-display">Твоє Ім'я *</label>
                        <input 
                          type="text" 
                          required
                          value={reserveName}
                          onChange={(e) => setReserveName(e.target.value)}
                          placeholder="Олександр Галдзіцький" 
                          className="w-full bg-luxury-beige border border-gold-accent/15 rounded-xl px-4 py-3 text-gold-light placeholder:text-gold-light/30 focus:border-gold-accent outline-none text-sm transition-colors duration-200"
                        />
                      </div>
                      
                      {/* Phone input */}
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-gold-light/60 font-medium mb-2 font-display">Номер Телефону *</label>
                        <input 
                          type="tel" 
                          required
                          value={reservePhone}
                          onChange={(e) => setReservePhone(e.target.value)}
                          placeholder="050 373 7912" 
                          className="w-full bg-luxury-beige border border-gold-accent/15 rounded-xl px-4 py-3 text-gold-light placeholder:text-gold-light/30 focus:border-gold-accent outline-none text-sm transition-colors duration-200"
                        />
                      </div>

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      
                      {/* Date input */}
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-gold-light/60 font-medium mb-2 font-display">Дата Візиту *</label>
                        <input 
                          type="date" 
                          required
                          value={reserveDate}
                          onChange={(e) => setReserveDate(e.target.value)}
                          className="w-full bg-luxury-beige border border-gold-accent/15 rounded-xl px-4 py-3 text-gold-light focus:border-gold-accent outline-none text-sm transition-colors duration-200"
                        />
                      </div>

                      {/* Time input */}
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-gold-light/60 font-medium mb-2 font-display">Оберіть Час *</label>
                        <select 
                          required
                          value={reserveTime}
                          onChange={(e) => setReserveTime(e.target.value)}
                          className="w-full bg-luxury-beige border border-gold-accent/15 rounded-xl px-4 py-3 text-gold-light focus:border-gold-accent outline-none text-sm transition-colors duration-200"
                        >
                          <option value="">Оберіть час...</option>
                          <option value="10:00">10:00</option>
                          <option value="11:30">11:30</option>
                          <option value="13:00">13:00</option>
                          <option value="14:30">14:30</option>
                          <option value="16:00">16:00</option>
                          <option value="17:30">17:30</option>
                          <option value="19:00">19:00</option>
                          <option value="20:30">20:30</option>
                          <option value="21:00">21:00</option>
                        </select>
                      </div>

                      {/* Guests selection */}
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-gold-light/60 font-medium mb-2 font-display">Кількість Людей</label>
                        <select 
                          value={reserveGuests}
                          onChange={(e) => setReserveGuests(e.target.value)}
                          className="w-full bg-luxury-beige border border-gold-accent/15 rounded-xl px-4 py-3 text-gold-light focus:border-gold-accent outline-none text-sm transition-colors duration-200"
                        >
                          <option value="1">1 гість</option>
                          <option value="2">2 гостей</option>
                          <option value="3">3 гостей</option>
                          <option value="4">4 гостей</option>
                          <option value="5">5+ людей (компанія)</option>
                        </select>
                      </div>

                    </div>

                    {/* Notes */}
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gold-light/60 font-medium mb-2 font-display">Особливі побажання</label>
                      <textarea 
                        rows={3}
                        value={reserveNotes}
                        onChange={(e) => setReserveNotes(e.target.value)}
                        placeholder="Наприклад: хочемо столик біля вікна, або святкування річниці..." 
                        className="w-full bg-luxury-beige border border-gold-accent/15 rounded-xl px-4 py-3 text-gold-light placeholder:text-gold-light/30 focus:border-gold-accent outline-none text-sm transition-colors duration-200 resize-none"
                      />
                    </div>

                    <div className="pt-4">
                      <button 
                        type="submit"
                        disabled={isReserving}
                        className="w-full py-4 bg-gold-accent hover:bg-gold-bright disabled:bg-gold-light/20 disabled:scale-100 disabled:shadow-none text-luxury-dark uppercase tracking-widest text-xs font-bold rounded-xl transition-all duration-300 shadow-[0_10px_25px_rgba(193,154,107,0.3)] hover:shadow-[0_10px_35px_rgba(229,193,88,0.4)] transform hover:-translate-y-0.5"
                      >
                        {isReserving ? "Проводимо резервацію..." : "Забронювати стіл"}
                      </button>
                    </div>

                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="booking-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-6 flex flex-col items-center"
                >
                  <div className="w-16 h-16 rounded-full bg-gold-accent/10 border-2 border-gold-bright flex items-center justify-center text-gold-bright mb-6 shadow-xl animate-pulse">
                    <Check className="w-8 h-8" />
                  </div>

                  <span className="text-[10px] uppercase font-mono tracking-widest text-gold-accent block mb-2">Резервація підтверджена</span>
                  <h2 className="text-3xl font-serif text-white tracking-tight mb-2">Ми чекаємо на вас, {reservationSuccess.name}!</h2>
                  <p className="text-sm font-light text-gold-light/60 max-w-lg mb-8 leading-relaxed">
                    Ваш розкішний столик на {reservationSuccess.guests} {Number(reservationSuccess.guests) === 1 ? 'особу' : Number(reservationSuccess.guests) < 5 ? 'особи' : 'людей'} зарезервовано. Код бронювання надіслано в нашу CRM систему адміністратора Кімбо.
                  </p>

                  {/* Aesthetic Physical Ticket style grid overlay */}
                  <div className="bg-luxury-beige rounded-2xl border border-gold-accent/20 p-6 w-full max-w-md text-left text-xs space-y-3 font-light relative overflow-hidden before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-4 before:h-8 before:bg-luxury-dark before:rounded-r-full after:content-[''] after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:w-4 after:h-8 after:bg-luxury-dark after:rounded-l-full">
                    <div className="flex justify-between border-b border-gold-light/10 pb-2">
                      <span className="text-gold-light/40">ID Код квитка</span>
                      <span className="font-mono text-gold-bright font-semibold">{reservationSuccess.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gold-light/40">Дата</span>
                      <span className="text-white font-medium">{reservationSuccess.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gold-light/40">Час</span>
                      <span className="text-white font-medium">{reservationSuccess.time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gold-light/40">Розмір столу</span>
                      <span className="text-white font-medium">{reservationSuccess.guests} чол.</span>
                    </div>
                    {reservationSuccess.specialRequests && (
                      <div className="border-t border-gold-light/10 pt-2 text-gold-light/50 text-[11px] italic leading-relaxed">
                        Побажання: {reservationSuccess.specialRequests}
                      </div>
                    )}
                  </div>

                  <div className="mt-10 flex gap-4 w-full justify-center">
                    <button 
                      onClick={cancelBooking}
                      className="px-6 py-3 border border-gold-accent/25 hover:border-gold-accent rounded-full text-gold-bright hover:bg-gold-accent/5 uppercase tracking-widest text-[10px] font-semibold transition-colors duration-200"
                    >
                      Скасувати або Змінити
                    </button>
                    <a 
                      href="#curated-menu"
                      className="px-6 py-3 bg-gold-accent hover:bg-gold-bright text-luxury-dark rounded-full uppercase tracking-widest text-[10px] font-bold duration-200 transition-colors"
                    >
                      Переглянути меню
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </section>

      {/* CONTACT & DETAILED INFORMATION */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Direct details Card Column */}
            <div className="lg:col-span-5 space-y-8">
              
              <div>
                <span className="text-[11px] uppercase tracking-[0.3em] font-medium text-gold-accent font-display block mb-3">Дні та Години зустрічі</span>
                <h2 className="text-3xl sm:text-4xl font-serif text-white tracking-tight leading-tight">Чекаємо На Тебе</h2>
                <p className="text-sm font-light text-gold-light/60 mt-4 leading-relaxed">
                  Знайдіть нас на одній з найпривабливіших історичних вулиць Івано-Франківська. Завітайте на чашку кави або замовте затишну їжу.
                </p>
              </div>

              {/* Working Hours Info */}
              <div className="bg-luxury-beige border border-gold-accent/10 rounded-2xl p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center space-x-4">
                    <span className="w-10 h-10 rounded-xl bg-gold-accent/10 flex items-center justify-center text-gold-bright shrink-0">
                      <MapPin className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="text-xs text-gold-light/40 block">Адреса</span>
                      <span className="text-sm font-medium text-white">вулиця Незалежності, 10А, Івано-Франківськ</span>
                    </div>
                  </div>
                  <a 
                    href="https://maps.google.com/?q=вулиця+Незалежності,+10А,+Івано-Франківськ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sm:self-center px-4 py-2 border border-gold-accent/40 text-gold-accent hover:text-white rounded-full text-xs uppercase tracking-wider font-semibold hover:bg-gold-accent/15 transition-all text-center flex items-center justify-center space-x-1 shrink-0"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Прокласти Маршрут</span>
                  </a>
                </div>

                <div className="flex items-center space-x-4 border-t border-gold-light/5 pt-4">
                  <span className="w-10 h-10 rounded-xl bg-gold-accent/10 flex items-center justify-center text-gold-bright shrink-0">
                    <Clock className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="text-xs text-gold-light/40 block">Час Роботи</span>
                    <span className="text-sm font-medium text-white flex items-center">
                      <span>Нд-Сб &bull; 10:00 - 22:00</span>
                      <span className="ml-2.5 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/35 rounded text-[9px] text-emerald-400 uppercase font-semibold">Відчинено</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-4 border-t border-gold-light/5 pt-4">
                  <span className="w-10 h-10 rounded-xl bg-gold-accent/10 flex items-center justify-center text-gold-bright shrink-0">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="text-xs text-gold-light/40 block">Телефон закладу</span>
                    <a href="tel:0503737912" className="text-sm font-medium text-gold-bright hover:underline font-mono">050 373 7912</a>
                  </div>
                </div>
              </div>

              {/* Instagram visual simulation grid representing luxury live aesthetics */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs uppercase tracking-widest text-gold-light/45 block font-medium">Слідкуйте за нами в Instagram</span>
                  <a 
                    href="https://instagram.com/kimbo.if" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-gold-bright hover:underline flex items-center space-x-1"
                  >
                    <Instagram className="w-3.5 h-3.5 text-gold-accent mr-1 inline" />
                    <span>@kimbo.if</span>
                  </a>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=150&q=80",
                    "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=150&q=80",
                    "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=150&q=80",
                    "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=150&q=80"
                  ].map((inst, index) => (
                    <a 
                      key={index} 
                      href="https://instagram.com/kimbo.if" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="h-16 rounded-lg overflow-hidden border border-gold-accent/10 hover:border-gold-accent/40 ease-in-out duration-300 block font-light"
                    >
                      <img src={inst} alt="Instagram simulation snap" className="w-full h-full object-cover rounded-none hover:scale-110 ease-in-out duration-300" referrerPolicy="no-referrer" />
                    </a>
                  ))}
                </div>
              </div>

            </div>

            {/* Embedded Google Maps Column */}
            <div className="lg:col-span-7 h-[420px] rounded-3xl overflow-hidden border border-gold-accent/15 bg-luxury-beige shadow-2xl relative">
              {/* Premium Custom dark stylized Iframe for map at Indepenence St 10A Ivano-Frankivsk */}
              <div className="absolute inset-0 z-0">
                <iframe 
                  title="Google Maps Location of Kimbo"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m4!2m2!1m2!1s0x4730c11100000000%3A0x6b777a8b4612345!2z0LLRg9C70LjRhtGPINCd0LXQt9Cw0LvQtdC20L3QvtGB0YLRliwgMTBBLCDIbNCy0LDQvdC6LdCk0YDQcirc0L3RgdC60YwsINIb0LLQsNC90L4t0KTRgNCw0L3QutGW0LLRgdGM0LrQsCDQvtCx0LvQsNGB0YLRjCwgNzYwMDA!5m2!1suk!2sua"
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) grayscale(80%) contrast(110%)" }} 
                  allowFullScreen={true}
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Minimal floating map action card */}
              <div className="absolute bottom-5 left-5 right-5 z-10 bg-luxury-dark/95 backdrop-blur-md p-4 rounded-2xl border border-gold-accent/20 flex items-center justify-between gap-3">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-gold-bright mt-0.5 shrink-0" />
                  <div>
                    <span className="text-white text-xs font-semibold block">Вулиця Незалежності, 10А</span>
                    <span className="text-gold-light/50 text-[10px] block">Івано-Франківськ, 76000 &bull; Біля Стометрівки</span>
                  </div>
                </div>
                <a 
                  href="https://maps.google.com/?q=вулиця+Незалежності,+10А,+Івано-Франківськ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-luxury-beige border border-gold-accent/30 hover:border-gold-accent text-gold-accent text-[10px] uppercase tracking-widest font-semibold rounded-full hover:bg-gold-accent/10 transition-colors whitespace-nowrap"
                >
                  Прокласти Маршрут
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* FOOTER FINE PRINT */}
      <footer className="bg-luxury-beige/80 border-t border-gold-accent/10 py-12 relative z-10 text-center text-xs">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center space-x-2">
            <span className="w-7 h-7 bg-gold-accent/10 border border-gold-accent/20 rounded-full flex items-center justify-center text-[10px] font-bold text-gold-bright">К</span>
            <span className="font-display font-medium tracking-widest text-white text-sm">КІМБО ІВАНО-ФРАНКІВСЬК</span>
          </div>

          <p className="text-gold-light/45 font-light">
            &copy; {new Date().getFullYear()} Кімбо. Всі права збережені. Створено з повагою до ресторанних традицій.
          </p>

          <div className="flex space-x-4 text-gold-light/50">
            <a href="#about" className="hover:text-gold-accent transition-colors">Про Нас</a>
            <span>&bull;</span>
            <a href="#curated-menu" className="hover:text-gold-accent transition-colors">Меню</a>
            <span>&bull;</span>
            <a href="#booking" className="hover:text-gold-accent transition-colors">Забронювати стіл</a>
          </div>

        </div>
      </footer>

      {/* FLOATING CHAT CONCIERGE COMPONENT */}
      <AnimatePresence>
        {chatOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-end pointer-events-none p-4 sm:p-6 md:p-10">
            
            {/* Dark Background Overlay (Locks focus) */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setChatOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm pointer-events-auto z-45"
            />

            {/* Chat Box Panel */}
            <motion.div 
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="w-full sm:w-[440px] h-[550px] bg-luxury-beige rounded-2xl border border-gold-accent/25 shadow-2xl flex flex-col justify-between pointer-events-auto z-50 overflow-hidden"
            >
              
              {/* Box Header */}
              <div className="bg-luxury-dark/95 border-b border-gold-accent/15 p-4 flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <span className="w-10 h-10 bg-gold-accent/10 border border-gold-accent/30 rounded-full flex items-center justify-center text-gold-bright shadow-lg font-display font-bold">K</span>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-luxury-dark animate-pulse" />
                  </div>
                  <div>
                    <h5 className="font-display font-medium text-white text-sm tracking-wide">Кімбо AI Concierge</h5>
                    <span className="text-[10px] text-emerald-400 block font-light">Сьогодні в гостях &bull; Онлайн</span>
                  </div>
                </div>
                <button 
                  onClick={() => setChatOpen(false)}
                  className="p-1 border border-gold-accent/10 rounded-full hover:border-gold-accent/40 text-gold-light/60 hover:text-gold-accent transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Box Chat Message logs */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-luxury-dark/40">
                {chatHistory.map((msg) => (
                  <div 
                    key={msg.id} 
                    className={`flex flex-col max-w-[85%] ${msg.role === "user" ? "ml-auto items-end" : "mr-auto items-start"}`}
                  >
                    <div 
                      className={`rounded-2xl p-3.5 text-xs leading-relaxed ${
                        msg.role === "user" 
                          ? "bg-gold-accent text-luxury-dark rounded-tr-none font-medium shadow-md" 
                          : "bg-luxury-beige text-gold-light border border-gold-accent/10 rounded-tl-none font-light"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[9px] text-gold-light/40 mt-1 uppercase font-mono">{msg.timestamp}</span>
                  </div>
                ))}

                {/* AI Typing loading indicator */}
                {aiTyping && (
                  <div className="flex flex-col items-start max-w-[85%] mr-auto">
                    <div className="bg-luxury-beige/95 border border-gold-accent/10 rounded-2xl rounded-tl-none px-4 py-3 flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 bg-gold-accent rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 bg-gold-accent rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 bg-gold-accent rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                    <span className="text-[9px] text-gold-light/40 mt-1 uppercase">Рефлексуємо над смаком...</span>
                  </div>
                )}
                
                <div ref={chatBottomRef} />
              </div>

              {/* Chat Predefined Fast Assistant Prompts */}
              <div className="px-4 py-2 bg-luxury-dark/80 flex flex-wrap gap-1.5 border-t border-gold-accent/10">
                <button 
                  onClick={() => handlePredefinedAiQuery("Розкажи про ваш Наполеон")}
                  className="px-2.5 py-1 rounded bg-luxury-beige hover:bg-gold-accent/10 border border-gold-accent/15 text-[10px] text-gold-bright transition-colors cursor-pointer"
                >
                  Наш Наполеон?
                </button>
                <button 
                  onClick={() => handlePredefinedAiQuery("Підкажи specialty сорти кави")}
                  className="px-2.5 py-1 rounded bg-luxury-beige hover:bg-gold-accent/10 border border-gold-accent/15 text-[10px] text-gold-bright transition-colors cursor-pointer"
                >
                  Які сорти Specialty?
                </button>
                <button 
                  onClick={() => handlePredefinedAiQuery("Які години роботи та контакти?")}
                  className="px-2.5 py-1 rounded bg-luxury-beige hover:bg-gold-accent/10 border border-gold-accent/15 text-[10px] text-gold-bright transition-colors cursor-pointer"
                >
                  Адреса та Час робот
                </button>
              </div>

              {/* Box Form Chat Input */}
              <form onSubmit={handleSendMessage} className="bg-luxury-dark border-t border-gold-accent/15 p-4 flex items-center space-x-2">
                <input 
                  type="text"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder="Запитайте щось у Кімбо..."
                  className="flex-1 bg-luxury-beige border border-gold-accent/10 rounded-xl px-3.5 py-2.5 text-xs text-gold-light placeholder:text-gold-light/35 focus:border-gold-accent outline-none transition-colors"
                />
                <button 
                  type="submit"
                  className="p-2.5 bg-gold-accent hover:bg-gold-bright text-luxury-dark rounded-xl flex items-center justify-center cursor-pointer transition-colors duration-200"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Absolute Bottom Right Floating Badge Helper to boot AI Concierge anytime */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:block">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setChatOpen(true)}
          className="p-4 bg-gold-accent text-luxury-dark rounded-full shadow-[0_4px_20px_rgba(193,154,107,0.4)] flex items-center space-x-2.5 cursor-pointer select-none group border border-gold-bright/30"
        >
          <Sparkles className="w-5 h-5 animate-pulse text-luxury-dark" />
          <span className="text-xs uppercase tracking-widest font-bold">Хост Кімбо</span>
          
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
        </motion.button>
      </div>

    </div>
  );
}
