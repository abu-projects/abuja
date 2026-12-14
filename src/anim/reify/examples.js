// Illustrative content for the development gallery only.
const layer=(id,body,style='')=>`<div data-track="${id}" class="${style}">${body}</div>`;
const art=(name,id)=>`<img alt="" src="/docs/research/reify/assets/${name}.png" data-track="${id}">`;
const list=(data,render)=>data.map(render).join('');
const heading=(i,title,sub)=>layer(i,`<h1>${title}</h1><p>${sub}</p>`,'heading');
const label=(text)=>`<span class="tag"><span>${text}</span></span>`;
const line='<svg viewBox="0 0 1200 300" preserveAspectRatio="none"><defs><linearGradient id="fade" x2="0" y2="1"><stop stop-color="#dfff44" stop-opacity=".24"/><stop offset="1" stop-color="#dfff44" stop-opacity="0"/></linearGradient></defs><path d="M0 130 Q310 250 520 110 T920 95 T1320 10 V310 H0Z" fill="url(#fade)"/><path d="M0 130 Q310 250 520 110 T920 95 T1320 10" fill="none" stroke="#deff44" stroke-width="3"/></svg>';
const icons=['◉','♢','▣','♙','✳','⚿','▤','◎'];
const face=(id,name,i)=>layer(id, layer(id+1,'<b>'+name+'</b><br>• Annual plan<br>• Rewards on purchases<br>• Worldwide access','card-info')+
  layer(id+2,'<b>◈ &nbsp; R E I F Y</b><span>)))</span><strong>'+name+'</strong><small>Membership &nbsp; / &nbsp; 0'+i+'</small>','face'),'slot');

export const examples={
  hero:()=>'<div class="intro">'+heading(0,'Unlock Your<br>Financial Potential','Earn rewards and manage your finances.')+art('hero',2)+layer(1,'↓','hint')+'</div>'+
    layer(3,face(4,'ELITE',3)+face(7,'PLUS',2)+face(10,'CORE',1)+layer(13,label('Get started'),'start'),'deck'),
  reading:()=>layer(14,'','ring')+layer(15,'','ring second')+
    layer(16,layer(17,list(['A new way to manage your money.','Travel with confidence.','Explore your options.','Make everyday spending simpler.','Build your next chapter.'],x=>'<div>'+x+'</div>'),'lines')),
  features:()=>heading(18,'Essential Features','Five ways to get more from your account')+
    layer(19,list(['Portfolio management','Market data','Connected accounts','Customer support','Personal insights'],(name,i)=>
      layer([20,21,23,25,27][i],'<b>'+name+'</b>'+(i===0?line:art(i===2?'ribbon':'ball',[0,22,24,26,28][i])),'tile')),'grid'),
  budget:()=>heading(29,'AI Budgeting Tools','Plan and track your goals')+
    layer(30,layer(31,art('sphere',32),'orb')+
      list(['Expense tracking','Goal setting','Smart budget','Categories','Financial insights','Budget alerts'],(title,i)=>{
        const n=[34,38,42,46,50,53][i];
        return `<div class="pair">${layer(n,layer(n+1,''),'connector')}${layer(n+2,title,'tile')}</div>`.replace('class="pair"',i<5?'class="pair" data-track="'+(n-1)+'"':'class="pair"');
      }),'pairs'),
  tools:()=>heading(56,'Advanced Security','Protection at every step')+
    layer(57,layer(58,list(icons,(icon,i)=>`<div class="sat" style="--angle:${Math.floor(i/2)*45+(i%2)*180}deg">${layer(59+i,icon)}</div>`),'orbit')+
      '<div class="gate-copy">Your account stays protected with secure access, card controls and transaction alerts.<br>'+label('Learn more')+'</div>','inside')+
    layer(67,layer(68,'','beam')+layer(69,layer(70,'♢'+layer(71,'◈'),'shield'),'crest'),'wall left')+
    layer(72,layer(73,'','beam'),'wall right'),
  chart:()=>heading(74,'Diversify Your Portfolio','Three markets in one place')+
    layer(75,line+layer(76,'','cover'),'chart')+
    layer(77,list(['Stocks','Commodities','Crypto'],(name,i)=>layer(78+i*2,art(name.toLowerCase(),79+i*2)+'<b>'+name+'</b>'+label('Learn more'),'market')),'markets'),
  logos:()=>heading(84,'Trusted by Industry Leaders','Our partners')+
    layer(85,layer(86,list(['◈ Studio','Aperture','⁕ Orbit','Core®','◉ Forma','Layers'],x=>'<b>'+x+'</b>'),'logos')+
      list([87,89,91,93],i=>layer(i,layer(i+1,''),i<91?'vertical':'horizontal')),'cross'),
  reviews:()=>heading(95,'Leadership Endorsements','What customers say')+
    layer(96,'<div class="ticker">'+list(Array(4).fill(['A clearer picture of spending.','Everything in one place.','Fast and easy payments.','Simple tools for daily life.']).flat(),(x,i)=>`<article>“${x}”<small>Member &nbsp; 0${i%4+1}</small></article>`)+'</div>','rail')+layer(97,'','shade'),
  phone:()=>heading(98,'Download Mobile App','Your account on the go')+
    layer(99,layer(100,layer(124,'◈','mark')+layer(101,
      '<header>'+layer(102,'◉ &nbsp; Hello, Yuki')+layer(103,'⌕')+layer(104,'⌗')+layer(105,'◌')+'</header>'+
      '<nav>'+list(['Wallet','Stocks','Crypto','News'],(x,i)=>layer(106+i,x))+'</nav>'+
      layer(110,'Wallet balance<h2>$48,650</h2>'+layer(111,line),'balance')+
      '<nav>'+list(['＋ Add','↗ Send','••• More'],(x,i)=>layer(112+i,x))+'</nav>'+
      '<section>'+list(['Transactions','View all','Coffee','− 25','Exchange','+ 240','Travel','− 180'],(x,i)=>layer(115+i,x))+'</section>'+
      layer(123,'⌂ &nbsp; Home　　　 ◇　　　 ⚙'),'screen'),'device'),'phone')+
    layer(125,layer(128,'Get the app')+layer(126,label('App Store'))+layer(127,label('Google Play')),'stores'),
  footer:()=>art('footer',129)+layer(130,'<h1>◈ REIFY</h1>'+layer(131,'<p>Financial insights</p>'+art('ribbon',132)+label('Subscribe'),'subscribe'),'foot')+
    layer(133,'Privacy　　 FAQ　　 Licensing','links'),
};
