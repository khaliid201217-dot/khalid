export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 max-w-3xl mx-auto">
      {/* العناوين باللون الأبيض لتناسب الخلفية الداكنة */}
      <h2 className="text-4xl font-bold text-center mb-4 text-white">تواصل معي</h2>
      <p className="text-center text-gray-300 mb-12">هل لديك فكرة مشروع أو ترغب في تصميم واجهة؟ يسعدني تواصلك.</p>
      
      {/* الحاوية الرئيسية للنموذج بتأثير الزجاج الشفاف (Glassmorphism) */}
      <div className="bg-black/40 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/10">
        <form className="space-y-6 text-right">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              {/* تسمية الحقل (Label) بلون رمادي فاتح */}
              <label className="block text-sm font-medium text-gray-200 mb-2">الاسم</label>
              
              {/* حقل الإدخال: خلفية شفافة (bg-white/5)، نص أبيض، وحدود تضيء بالأزرق عند التحديد */}
              <input 
                type="text" 
                className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="أدخل اسمك الكريم"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">البريد الإلكتروني</label>
              <input 
                type="email" 
                className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="example@mail.com"
                dir="ltr"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-200 mb-2">الرسالة</label>
            {/* مربع النصوص (Textarea): نفس التنسيق الزجاجي للحقول السابقة */}
            <textarea 
              rows={5}
              className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
              placeholder="اكتب رسالتك هنا..."
            ></textarea>
          </div>
          
          {/* زر الإرسال مع تأثير توهج أزرق عند مرور الفأرة ليناسب عين التنين */}
          <button 
            type="button" 
            className="w-full py-4 bg-blue-600 text-white rounded-lg font-bold text-lg hover:bg-blue-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.6)] hover:-translate-y-1 transition-all duration-300"
          >
            إرسال الرسالة
          </button>
        </form>
      </div>
    </section>
  );
}