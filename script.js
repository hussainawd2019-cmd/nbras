// ═══════════════════════════════════════════════
//   NABRAS — INTERACTIVE JAVASCRIPT CODE
// ═══════════════════════════════════════════════

document.addEventListener("DOMContentLoaded", () => {
    const reveals = document.querySelectorAll('.reveal');
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('section');
  
    // تأثير ظهور العناصر التدريجي وتحديث عناصر الـ Sidebar النشطة عند التمرير
    function revealOnScroll() {
      let windowHeight = window.innerHeight;
  
      // وظيفة الـ Reveal للمحتويات
      reveals.forEach(el => {
        let elementTop = el.getBoundingClientRect().top;
        let elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) {
          el.classList.add('visible');
        }
      });
  
      // تتبع القسم الحالي لتغيير المؤشر في القائمة الجانبية تلقائياً
      let currentSection = "";
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - windowHeight / 3) {
          currentSection = section.getAttribute('id');
        }
      });
  
      navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-section') === currentSection) {
          item.classList.add('active');
        }
      });
    }
  
    // تشغيل الدالة عند تحميل الصفحة وعند التمرير (Scroll)
    window.addEventListener('scroll', revealOnScroll);
    window.addEventListener('load', revealOnScroll);
    
    // تشغيل أولي سريع للتأكد من ظهور عناصر الـ Hero وما يليه مباشرة
    revealOnScroll();
  
    // التمرير السلس والانتقال الأنيق عند النقر فوق روابط القائمة الجانبية
    navItems.forEach(item => {
      item.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if(targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
});