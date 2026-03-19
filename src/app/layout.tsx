// استدعاء الخط المخصص من مكتبة خطوط جوجل المدمجة في نكست جي اس
import { El_Messiri } from 'next/font/google';
import "./globals.css";

// إعداد الخط: تحديد اللغة (arabic) والأوزان التي سنحتاجها من النحيف إلى العريض
const elMessiri = El_Messiri({ 
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  display: 'swap', // لضمان ظهور النص مباشرة ريثما يتم تحميل الخط
});

export const metadata = {
  title: 'خالد - معرض الأعمال',
  description: 'معرض أعمال ومشاريع المطور خالد',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // تمرير المتغير elMessiri.className إلى وسم html ليتم تطبيق الخط على كامل الموقع تلقائياً
    <html lang="ar" dir="rtl" className={elMessiri.className}>
      <body>{children}</body>
    </html>
  );
}