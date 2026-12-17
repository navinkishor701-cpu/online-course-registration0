const courses = [
 {id:'web',title:'Web Development Foundations',category:'Technology',level:'Beginner',duration:'6 weeks',price:'Free',symbol:'⌘',visual:'tech',description:'Build your first responsive websites with HTML, CSS and JavaScript.'},
 {id:'data',title:'Data Science Essentials',category:'Technology',level:'Beginner',duration:'8 weeks',price:'Free',symbol:'⌁',visual:'data',description:'Explore data, discover patterns and learn the basics of analysis.'},
 {id:'ui',title:'UI/UX Design Studio',category:'Design',level:'All levels',duration:'5 weeks',price:'Free',symbol:'✳',visual:'design',description:'Learn to shape intuitive digital experiences through design thinking.'},
 {id:'business',title:'Business & Entrepreneurship',category:'Business',level:'Beginner',duration:'4 weeks',price:'Free',symbol:'↗',visual:'business',description:'Turn ideas into plans and understand the basics of starting up.'},
 {id:'writing',title:'Creative Writing Workshop',category:'Design',level:'All levels',duration:'3 weeks',price:'Free',symbol:'✎',visual:'writing',description:'Find your voice and learn to tell clear, compelling stories.'},
 {id:'marketing',title:'Digital Marketing Basics',category:'Business',level:'Beginner',duration:'4 weeks',price:'Free',symbol:'◎',visual:'marketing',description:'Understand audiences, content strategy and digital campaigns.'}
];
const grid = document.getElementById('courseGrid');
const search = document.getElementById('courseSearch');
const select = document.getElementById('courseSelect');
const form = document.getElementById('registrationForm');
const confirmation = document.getElementById('confirmation');
const toast = document.getElementById('toast');
let activeCategory = 'All';
let toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2800)}
function renderCourses(){
 const term=search.value.trim().toLowerCase();
 const list=courses.filter(c=>(activeCategory==='All'||c.category===activeCategory)&&(c.title+' '+c.category+' '+c.description).toLowerCase().includes(term));
 grid.innerHTML=list.length?list.map(c=>`<article class="course-card"><div class="course-visual visual-${c.visual}"><span class="category">${c.category.toUpperCase()}</span><span class="course-symbol">${c.symbol}</span></div><div class="course-body"><div class="course-meta"><span>◷ ${c.duration}</span><span>· ${c.level}</span></div><h3>${c.title}</h3><p>${c.description}</p><div class="course-bottom"><strong>${c.price}</strong><button type="button" data-enroll="${c.id}">Register ↗</button></div></div></article>`).join(''):'<div class="empty-state">No courses found. Try a different search.</div>';
}
courses.forEach(c=>{const option=document.createElement('option');option.value=c.id;option.textContent=c.title;select.appendChild(option)});
renderCourses();
search.addEventListener('input',renderCourses);
document.getElementById('filters').addEventListener('click',e=>{const button=e.target.closest('[data-category]');if(!button)return;activeCategory=button.dataset.category;document.querySelectorAll('.filter').forEach(b=>b.classList.toggle('active',b===button));renderCourses()});
grid.addEventListener('click',e=>{const button=e.target.closest('[data-enroll]');if(!button)return;select.value=button.dataset.enroll;document.getElementById('register').scrollIntoView({behavior:'smooth'});setTimeout(()=>form.elements.fullName.focus({preventScroll:true}),450)});
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('navLinks').classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>document.getElementById('navLinks').classList.remove('open')));
form.addEventListener('submit',e=>{
 e.preventDefault();if(!form.reportValidity())return;
 const data=Object.fromEntries(new FormData(form).entries());
 const course=courses.find(c=>c.id===data.course);
 const registration={...data,courseTitle:course?course.title:'',id:'LS-'+Date.now().toString().slice(-8),registeredAt:new Date().toLocaleString()};
 const records=JSON.parse(localStorage.getItem('learnsphereRegistrations')||'[]');records.push(registration);localStorage.setItem('learnsphereRegistrations',JSON.stringify(records));
 document.getElementById('confirmationText').textContent=`Thank you, ${registration.fullName}. Your demo registration for ${registration.courseTitle} has been saved in this browser. Your registration ID is ${registration.id}.`;
 confirmation.classList.remove('hidden');confirmation.dataset.registrationId=registration.id;confirmation.scrollIntoView({behavior:'smooth',block:'center'});form.reset();showToast('Registration saved successfully.');
});
document.getElementById('printConfirmation').addEventListener('click',()=>window.print());
document.getElementById('newRegistration').addEventListener('click',()=>{confirmation.classList.add('hidden');document.getElementById('register').scrollIntoView({behavior:'smooth'})});
