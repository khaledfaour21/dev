import React from "react";

export default function HomeAr() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-base-200 to-base-300" dir="rtl">
      <main className="container mx-auto px-6 py-16 bg-stars container-custom relative pt-24 max-w-7xl">
        <div className="hero min-h-[85vh] relative">
          <div className="hero-content flex-col lg:flex-row gap-16 max-w-7xl pt-14 lg:pt-0 relative z-10">
            <div className="flex-1 flex justify-center order-1 lg:order-none mobile-hero-image-container">
              <img src="/hero.webp" alt="Hero" className="w-full max-w-md lg:max-w-none mobile-hero-image" />
            </div>
            <div className="flex-1 text-center lg:text-right mobile-hero-content" dir="auto">
              <div className="badge badge-primary badge-outline text-base p-3 mb-4 hidden md:inline-flex fustat-font">
                🚀 ودّع الإرسال اليدوي، وركّز على العملاء
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold gradient-text mb-6 pb-2 leading-tight fustat-font">
                حوّل إيميلاتك الباردة إلى{" "}
                <span className="text-primary">عملاء محتملين</span>
              </h1>
              <p className="text-xl text-base-content/80 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0 fustat-font">
                <span className="font-semibold">تواصل شخصي على نطاق واسع</span>...<br />
                أرسل إيميلات باردة مخصصة تصل الinbox، لا البريد المزعج.<br />
                قسّم قوائم عملائك المحتملين، خصص الإيميلات بحقول ديناميكية، ثم جدول الحملات.<br />
                كل ذلك مع تتبع معدل الفتح، الرد وزيارات اللينكات المضمنة في الإيميل المرسل في مكان واحد.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 fustat-font">
                <div className="flex items-center gap-3 hidden md:inline-flex">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <i className="fas fa-brain text-primary"></i>
                  </div>
                  <span className="font-medium">تحرك بناءً على الأرقام</span>
                </div>
                <div className="flex items-center gap-3 justify-center lg:justify-start">
                  <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                    <i className="fas fa-chart-line text-secondary"></i>
                  </div>
                  <span className="font-medium">تواصل على نطاق واسع</span>
                </div>
                <div className="flex items-center gap-3 justify-center lg:justify-start">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                    <i className="fas fa-clock text-accent"></i>
                  </div>
                  <span className="font-medium">وفر أكثر من 10 ساعات أسبوعيًا</span>
                </div>
                <div className="flex items-center gap-3 hidden md:inline-flex">
                  <div className="w-10 h-10 bg-info/10 rounded-full flex items-center justify-center">
                    <i className="fas fa-bullseye text-info"></i>
                  </div>
                  <span className="font-medium">صل إلى صندوق الوارد لعملائك</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start fustat-font">
                <a href="#early-access" className="btn btn-primary btn-lg gap-2 hover:scale-105 transition-transform shadow-lg">
                  <i className="fas fa-rocket"></i>
                  انضم إلى قائمة الانتظار
                </a>
                <a href="https://gataraai.zohobookings.com/#/ceo-call" className="btn btn-outline btn-lg gap-2 mobile-visible-btn">
                  <i className="fas fa-play"></i>
                  احجز عرضًا تجريبيًا
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
