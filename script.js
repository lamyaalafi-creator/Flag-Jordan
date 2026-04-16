// التمرير السلس للأقسام
function scrollToSection(id){
  document.getElementById(id).scrollIntoView({
    behavior:"smooth"
  });
}

// تشغيل النشيد
function playAnthem(){
  let audio = document.getElementById("anthem");
  audio.play();
}

// تشغيل تلقائي مع محاولة المتصفح
window.onload = function(){
  let audio = document.getElementById("anthem");
  audio.play().catch(()=> {
    console.log("التشغيل التلقائي غير مسموح");
  });
};