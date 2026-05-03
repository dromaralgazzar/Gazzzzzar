const menu = document.querySelector('[data-menu]');
document.querySelectorAll('[data-menu-toggle]').forEach(btn => btn.addEventListener('click', () => menu.classList.toggle('open')));
document.querySelectorAll('[data-menu] a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{ if(entry.isIntersecting){ entry.target.classList.add('show'); observer.unobserve(entry.target); } });
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const serviceSelect = document.querySelector('select[name="service"]');
document.querySelectorAll('.book-service').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const service = btn.dataset.service || '';
    if(serviceSelect) serviceSelect.value = service;
    document.querySelector('#booking').scrollIntoView({behavior:'smooth'});
  });
});

const form = document.getElementById('bookingForm');
if(form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = new FormData(form);
    const message = `مرحبًا، أريد تأكيد حجز موعد في GAZZAR Dental Clinic%0A%0A`+
      `الاسم: ${encodeURIComponent(data.get('name') || '')}%0A`+
      `رقم الموبايل: ${encodeURIComponent(data.get('phone') || '')}%0A`+
      `الخدمة المطلوبة: ${encodeURIComponent(data.get('service') || '')}%0A`+
      `التاريخ: ${encodeURIComponent(data.get('date') || '')}%0A`+
      `الساعة: ${encodeURIComponent(data.get('time') || '')}%0A`+
      `أفضل وقت للتواصل: ${encodeURIComponent(data.get('preferred') || '')}%0A`+
      `ملاحظات: ${encodeURIComponent(data.get('notes') || 'لا يوجد')}`;
    window.open(`https://wa.me/201221753277?text=${message}`, '_blank');
  });
}
