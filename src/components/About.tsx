export default function About() {
  const skills = ['', '', '', '', '', '', ''];

  return (
    // إزالة bg-gray-50 لجعل القسم شفافاً بالكامل
    <section id="about" className="py-20">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-white">من أنا؟</h2>
        
        {/* استبدال الصندوق الأبيض بصندوق زجاجي داكن */}
        <div className="bg-black/30 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12 border border-white/10 flex flex-col md:flex-row gap-10 items-center">
          
          <div className="flex-1 space-y-6 text-lg text-gray-300 leading-relaxed">
            <p>
              أنا مطور واجهات أمامية شغوف ببناء تجارب ويب فريدة وسهلة الاستخدام. أؤمن بأن التصميم الجيد لا يقتصر على المظهر فقط، بل على كيفية عمل التطبيق وخدمته للمستخدم.
            </p>
            <p>
              أسعى دائماً لتعلم أحدث التقنيات وتطبيقها في مشاريعي لضمان أعلى مستويات الأداء والجودة.
            </p>
          </div>
          
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-6 text-white border-b border-white/20 pb-2 inline-block">مهاراتي التقنية</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                // أزرار المهارات بتصميم زجاجي وتأثير عند مرور الفأرة
                <span 
                  key={index} 
                  className="px-4 py-2 bg-white/10 text-white rounded-lg font-medium border border-white/10 hover:bg-blue-600 hover:border-blue-600 transition-all cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}