export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-32 px-4">
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
        مرحباً، أنا <span className="text-blue-500 drop-shadow-[0_0_15px_rgba(59,130,246,0.8)]">  
        خالد</span> 
      </h1>
      <p className="text-xl md:text-2xl text-white dark:text-gray-400 max-w-2xl mb-10 leading-relaxed">
        مطور واجهات ومصمم ويب. أهتم ببناء تجارب استخدام حديثة، سريعة، ومبتكرة باستخدام أحدث التقنيات.
      </p>
      <div className="flex gap-4">
        <a 
          href="#projects" 
          className="px-8 py-3 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition shadow-lg shadow-blue-500/30"
        >
          تصفح أعمالي
        </a>
        <a 
          href="#contact" 
          className="px-8 py-3 bg-gray-100 text-gray-900 rounded-full font-medium hover:bg-gray-200 transition dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
        >
          تواصل معي
        </a>
      </div>
    </section>
  );
}
