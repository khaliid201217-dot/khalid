export default function Projects() {
  const myProjects = [
    { id: 1, title: 'منصة تعليمية', desc: 'منصة متكاملة لعرض الدورات التعليمية مع نظام دفع متطور.', tech: ['Next.js', 'Tailwind', 'Stripe'] },
    { id: 2, title: 'تطبيق إدارة المهام', desc: 'تطبيق تفاعلي لإدارة المهام اليومية مع واجهة مستخدم سلسة.', tech: ['React', 'TypeScript', 'Firebase'] },
    { id: 3, title: 'متجر إلكتروني', desc: 'متجر لبيع المنتجات الرقمية بتصميم عصري وسريع جداً.', tech: ['Next.js', 'Prisma', 'PostgreSQL'] },
  ];

  return (
    // إزالة أي لون خلفية من القسم الرئيسي ليعرض خلفية الموقع الأصلية
    <section id="projects" className="py-20 px-4 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-12 text-white">أبرز مشاريعي</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {myProjects.map((project) => (
          <div 
            key={project.id} 
            // استخدام التأثير الزجاجي: خلفية سوداء شفافة جداً مع ضبابية وحدود بيضاء خفيفة
            className="bg-black/30 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 transition-all duration-300 border border-white/10"
          >
            <div className="h-48 bg-linear-to-br from-blue-600/50 to-indigo-900/50 w-full border-b border-white/10"></div>
            
            <div className="p-6">
              {/* تغيير ألوان النصوص لتكون بيضاء وفاتحة لتناسب الخلفية الداكنة */}
              <h3 className="text-2xl font-bold mb-2 text-white">{project.title}</h3>
              <p className="text-gray-300 mb-4">{project.desc}</p>
              
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t, index) => (
                  // أزرار التقنيات بتصميم شفاف يناسب الهوية الجديدة
                  <span key={index} className="px-3 py-1 bg-white/10 text-blue-300 text-sm font-medium rounded-full border border-white/20">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}