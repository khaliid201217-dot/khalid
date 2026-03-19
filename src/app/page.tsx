// src/app/page.tsx
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    // الحاوية الرئيسية: أضفنا مسار الصورة هنا مع خاصية bg-fixed لتثبيتها عند التمرير
    <div className="min-h-screen flex flex-col font-sans text-white bg-[url('/dr.png')] bg-cover bg-center bg-fixed bg-no-repeat relative" dir="rtl">
      
      {/* طبقة التعتيم (Overlay) الثابتة: تغطي كامل الشاشة وتجعل النصوص قابلة للقراءة فوق التنين */}
      <div className="fixed inset-0 bg-black/70 z-0 pointer-events-none"></div>
      
      {/* حاوية المحتوى: نستخدم z-10 لضمان بقاء الأقسام فوق طبقة التعتيم */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        
        <main className="grow">
          <Hero />
          <Projects />
          <About />
          <Contact />
        </main>
        
        <Footer />
      </div>

    </div>
  );
}