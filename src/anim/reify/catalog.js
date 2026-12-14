import tracks from './tracks.json' with { type: 'json' };
import geometry from './geometry.json' with { type: 'json' };

// Suggested placements only. No production page imports this catalog.
export const placements={
  hero:['home','صفحات الموبايل والويب أب · ابدأ بجهاز واحد تحت العنوان، وافرده لثلاث شاشات قبل ظهور شرح كل شاشة.'],
  reading:['circle-rotate-section','الرئيسية · في «لمن نعمل» أضئ جملة واحدة لكل فئة مع دائرة أصغر تحيط بالنص.'],
  features:['features-hero-background-00','تفاصيل الخدمة · اجمع بطاقات المزايا من الجهات الأربع واتركها ثابتة للقراءة.'],
  budget:['budgeting-tools-background-01','الدعم بعد الإطلاق · اربط المنتج بالتحديثات والمراقبة والصيانة بخطوط تظهر بالتتابع.'],
  tools:['security-background-01','الرئيسية · افتح البوابة في قسم الأدوات ووزّع أيقونات التصميم والتطوير والذكاء الاصطناعي حول النص.'],
  chart:['trading-background','خطوات العمل · ارسم المسار وأظهر كل مرحلة عند وصول الخط إليها.'],
  logos:['clients-background','الأعمال · افتح شبكة المشاريع الإضافية بالخطوط ثم أظهر صور المشاريع.'],
  reviews:['testimonials-tickers','آراء العملاء · استخدم الشريط عند توفّر اقتباسات فعلية مع إيقافه عند القراءة.'],
  phone:['app-background','عرض مشروع موبايل · جمّع بيانات التطبيق داخل الهاتف مرة واحدة عند الوصول للمشروع.'],
  footer:['footer-reveal-elements','التواصل · أظهر عنوان التواصل والزر مع الموجة، واترك حقول النموذج ثابتة.'],
};

export const scenes = [
  ['hero','Hero','حركة الهيرو والكروت','العنوان والوصف في المنتصف. الكارت تحتهم فوق الموجة، يستقيم ويتثبت. الجانبان يخرجان من خلفه ثم تنزل التفاصيل تحت كل كارت ويظهر الزر.',0,13],
  ['reading','About','دائرة القراءة','حلقتان تدوران في اتجاهين عكسيين. السكرول يضيف لفة ويغيّر السطر المضيء بين خمس حالات، ثم يصغر النص.',14,17],
  ['features','Features Section','تجمّع المميزات','يختفي العنوان وتقترب خمس بطاقات من أماكنها من اتجاهات مختلفة. المجسمات تطفو والموجة تنكمش داخل البطاقة.',18,28],
  ['budget','Budgeting Tools Section','المجسّم والخطوط','تكبر الكرة وتظهر ثلاثة أزواج من الخطوط والبطاقات بالتتابع. تنكمش الخطوط عند ظهور كل زوج ثم يصغر المجسم.',29,55],
  ['tools','Security Section','بوابة الأدوات','الدرع يصغر ويضيء. ينفتح الخطان من المنتصف ويظهر النص. ثماني أيقونات تدور حوله وتعكس دورانها لتظل مستقيمة. الرجوع يقفل البوابة.',56,73],
  ['chart','Trading Section','الموجة وثلاث بطاقات','ينكشف الرسم من اليسار. تدور المجسمات وتظهر البطاقات الثلاث بالتتابع فوق الموجة ثم يخفت الرسم.',74,83],
  ['logos','Clients Section','شبكة الشعارات','خطان أفقيان وخطان رأسيان يظهرون في المركز ثم يتباعدون، وتكبر الشعارات الستة داخل الشبكة.',84,94],
  ['reviews','Testimonials Section','شريط الآراء','يتلاشى العنوان وينكشف الشريط المتحرك مع نزول الظل. مرّر المؤشر فوق الشريط لاختبار توقفه.',95,97],
  ['phone','App Section','تجميع شاشة الموبايل','تدخل الصورة والأزرار والرصيد والعمليات من اتجاهات مختلفة. يصغر الجهاز ويرتفع، يتحرك الرسم، ثم تظهر أزرار التحميل.',98,128],
  ['footer','Footer','ظهور الفوتر','ترتفع الموجة ويكبر المحتوى وتظهر عناصر الاشتراك والروابط معاً. الموجة الداخلية تستقيم عند دخولها.',129,133],
].map(([key,section,title,description,first,last])=>({
  key,section,title,description,anchor:placements[key][0],proposal:placements[key][1],tracks:tracks.slice(first,last+1),
}));

export function breakpoint(width) {
  return width < 810 ? 'phone' : width < 1200 ? 'tablet' : width < 2400 ? 'desktop' : 'wide';
}

export function resolveTrack(track,size) {
  return {...track,...track[size]};
}

// Coordinates relative to the start of a single scene, in CSS pixels.
// Nested markers (chart rows and client reveals) share a parent's scroll interval.
export function measure(scene,width,height) {
  const size = breakpoint(width);
  const px = value => value?.endsWith('vh') ? parseFloat(value)*height/100 : parseFloat(value);
  const prop = (key,field) => px(geometry[key][size]?.[field] ?? geometry[key].wide[field]);
  const h = key => prop(key,'height');
  const bounds = {};
  let cursor = 0;
  function place(key,start=cursor,length=h(key)) {
    bounds[key]=[start,start+length];
    cursor=start+length;
  }
  const sequence = (...keys) => keys.forEach(key=>place(key));
  let span=h(scene.section);
  switch(scene.key) {
    case 'hero': {
      place('home',0,height);
      cursor=prop('Cards Section','top')+400;
      sequence('release-cards-stack','release-cards-details');
      span=Math.max(prop('Cards Section','top')+h('Cards Section'),cursor+height*.4);
      break;
    }
    case 'reading':
      // About starts behind the preceding card scene in the source.
      place('circle-rotate-section',0,span-1600);
      cursor=0;
      // The tablet marker column has seven equal flex children across 700vh.
      for (const key of scene.tracks.at(-1).steps.slice(1)) place(key,cursor,size==='tablet'?span/7:h(key));
      bounds['about-first']=[-height,0];
      span-=1600;
      break;
    case 'features':
      sequence('features-hero-background-00','features-cards-00','features-blank');
      break;
    case 'budget':
      sequence('budgeting-tools-background-01','3D Budgeting Tools');
      for (const n of [1,2,3]) sequence('budgeting-line-0'+n,'budgeting-card-0'+n);
      place('Budgeting Scale Down');
      break;
    case 'tools':
      cursor=h('Security-Background-00');
      sequence('security-background-01','shield-00','shield-000','shield-fill','open-walls-00','open-walls-01');
      break;
    case 'chart':
      sequence('trading-background','trading-chart-00');
      cursor-=.75*height;
      sequence('trading-chart-1','trading-chart-2','trading-chart-3','trading-outro');
      break;
    case 'logos':
      place('clients-background');
      place('clients-background-lines',cursor-h('clients-background-lines'));
      sequence('lines-reveal','moving-lines');
      place('clients-reveal',cursor-h('clients-reveal'));
      place('clients-outro');
      break;
    case 'reviews':
      cursor=h('Testimonials-Heading');
      sequence('testimonials-tickers','ticker-shadow');
      break;
    case 'phone':
      sequence('app-background','app-scroll-section-00','app-scroll-section-01','app-scroll-section-02','app-scroll-blur','app-scroll-download');
      break;
    case 'footer':
      place('footer-reveal-elements',height);
      span=height*1.6;
      break;
  }
  // Preserve heading fades that start while the previous section is still visible.
  const leading = Math.max(0,...scene.tracks.map(raw=>{
    const t=resolveTrack(raw,size);
    return t.marker && !t.disabled ? -interval(t,{bounds,height})[0] : 0;
  }));
  if(leading){
    for(const pair of Object.values(bounds)){pair[0]+=leading;pair[1]+=leading;}
    span+=leading;
  }
  // An isolated preview has no following section to supply the final scroll travel.
  const end = Math.max(height*.5,span-height || 0,...scene.tracks.map(raw=>{
    const t=resolveTrack(raw,size);
    return t.marker && !t.disabled ? bounds[t.marker][1]-height*(t.threshold||0) : 0;
  }));
  return {bounds,size,height,span,end,leading,drop:scene.key==='hero'?prop('Cards Section','top'):0};
}

export const clamp = x => Math.max(0,Math.min(1,x));
export function interval(t,layout) {
  const [a,b]=layout.bounds[t.marker];
  const offset=1+(t.threshold||0)*layout.height;
  const start=t.marker==='home' ? 0 : a-offset;
  return [start,b-offset];
}
export function progress(t,layout,scroll) {
  if (!t.marker || t.disabled) return 1;
  const [a,b]=interval(t,layout);
  return clamp((scroll-a)/Math.max(1,b-a));
}

export function pose(track,p,time=0) {
  const values={};
  for (const [key,[a,b]] of Object.entries(track.values||{}))
    values[key]=track.disabled ? (key==='scale'||key==='opacity'?1:0) : a+(b-a)*p;
  if (track.seconds) {
    const phase=time/track.seconds;
    const factor=track.repeat==='mirror' ? 1-Math.abs(phase%2-1) : phase%1;
    for (const [k,v] of Object.entries(track.cycle)) values[k]=(values[k]||0)+v*factor;
  }
  return values;
}
