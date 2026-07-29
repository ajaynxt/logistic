const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
const WA="919929562585";

const styles=[
 {name:"Integrated Logistics",eyebrow:"One Platform · Every Movement",title:"Move Freight Faster. Smarter. Safer.",text:"Road, rail, air, sea and warehousing support through one accountable operations team.",img:"https://images.pexels.com/photos/18885403/pexels-photo-18885403.jpeg?auto=compress&cs=tinysrgb&w=1800",accent:"#1457ff",cls:"style-global"},
 {name:"Local Road Transport",eyebrow:"Pan-India Surface Transport",title:"Dependable Road Freight for Every Business Lane.",text:"Full truckload, part-load and regional distribution with visible milestones and responsive support.",img:"https://images.pexels.com/photos/29786116/pexels-photo-29786116.jpeg?auto=compress&cs=tinysrgb&w=1800",accent:"#0c9b74",cls:"style-minimal"},
 {name:"Heavy Freight",eyebrow:"Industrial & Project Cargo",title:"Heavy Cargo. Disciplined Execution.",text:"Vehicle planning, route surveys, load security and control-room coordination for complex movements.",img:"https://images.pexels.com/photos/31856778/pexels-photo-31856778.jpeg?auto=compress&cs=tinysrgb&w=1800",accent:"#ff6a00",cls:"style-industrial"},
 {name:"Part Load Network",eyebrow:"PTL & Parcel Distribution",title:"Smaller Loads, Wider Reach, Clearer Visibility.",text:"Consolidated freight built for MSMEs, distributors, retailers and recurring intercity movement.",img:"https://images.pexels.com/photos/21838827/pexels-photo-21838827.jpeg?auto=compress&cs=tinysrgb&w=1800",accent:"#7a4dff",cls:"style-minimal"},
 {name:"Warehousing & 3PL",eyebrow:"Storage · Fulfilment · Distribution",title:"A Warehouse Network That Moves With Demand.",text:"Inventory, pick-pack, cross-docking and dispatch operations connected to transport capacity.",img:"https://images.pexels.com/photos/24244230/pexels-photo-24244230.jpeg?auto=compress&cs=tinysrgb&w=1800",accent:"#e34f6f",cls:"style-premium"},
 {name:"Last-Mile Delivery",eyebrow:"City Distribution",title:"From Hub to Customer, Without Losing Control.",text:"Route planning, delivery proof, exception handling and customer updates for urban distribution.",img:"https://images.pexels.com/photos/3876392/pexels-photo-3876392.jpeg?auto=compress&cs=tinysrgb&w=1800",accent:"#ff8a00",cls:"style-minimal"},
 {name:"Container & Port",eyebrow:"Port Drayage & Container Movement",title:"Containers Coordinated From Gate to Destination.",text:"Container transport, port coordination, handling support and commercial documentation.",img:"https://images.pexels.com/photos/24244230/pexels-photo-24244230.jpeg?auto=compress&cs=tinysrgb&w=1800",accent:"#f2b705",cls:"style-industrial"},
 {name:"Ocean Freight",eyebrow:"Global Trade Logistics",title:"Ocean Freight With a Clear Commercial Journey.",text:"FCL, LCL, forwarding, customs coordination and destination delivery through one trade desk.",img:"https://images.pexels.com/photos/262353/pexels-photo-262353.jpeg?auto=compress&cs=tinysrgb&w=1800",accent:"#00a3c7",cls:"style-global"},
 {name:"Air Cargo",eyebrow:"Time-Critical Freight",title:"When the Shipment Cannot Wait.",text:"Air cargo planning, airport handling and priority movement for urgent domestic and international freight.",img:"https://images.pexels.com/photos/29358895/pexels-photo-29358895.jpeg?auto=compress&cs=tinysrgb&w=1800",accent:"#db2738",cls:"style-premium"},
 {name:"Cold Chain",eyebrow:"Temperature-Controlled Logistics",title:"Protect Product Integrity at Every Handover.",text:"Reefer movement and monitored handling for pharma, dairy, food and sensitive products.",img:"https://images.pexels.com/photos/35501715/pexels-photo-35501715.jpeg?auto=compress&cs=tinysrgb&w=1800",accent:"#20a4f3",cls:"style-premium"}
];

const departments=[
 {k:"Road Operations",t:"Road Transport Control",x:"Route planning, vehicle assignment, driver coordination and live trip exception handling.",l:["FTL and PTL planning","Lane and transit-time control","Driver and vehicle coordination","GPS milestone monitoring"],img:"https://images.pexels.com/photos/18885403/pexels-photo-18885403.jpeg?auto=compress&cs=tinysrgb&w=1200"},
 {k:"Warehouse",t:"Warehousing & Fulfilment",x:"Storage, stock handling, picking, packing and dispatch accuracy across distribution operations.",l:["Inventory visibility","Pick-pack-dispatch","Cross-docking","Returns handling"],img:"https://images.pexels.com/photos/24244230/pexels-photo-24244230.jpeg?auto=compress&cs=tinysrgb&w=1200"},
 {k:"Last Mile",t:"Urban Distribution",x:"Route sequencing, delivery execution and proof-of-delivery management for city operations.",l:["Route clustering","Delivery windows","Customer alerts","Digital POD"],img:"https://images.pexels.com/photos/21838827/pexels-photo-21838827.jpeg?auto=compress&cs=tinysrgb&w=1200"},
 {k:"Global Trade",t:"Air, Sea & Customs Desk",x:"Shipment planning, forwarding coordination and documentation for international trade.",l:["FCL and LCL","Air freight","Customs coordination","Port and airport handling"],img:"https://images.pexels.com/photos/29358895/pexels-photo-29358895.jpeg?auto=compress&cs=tinysrgb&w=1200"},
 {k:"Fleet",t:"Fleet Management",x:"Vehicle readiness, preventive maintenance, fuel discipline and utilisation monitoring.",l:["Vehicle documents","Maintenance planning","Fuel controls","Capacity allocation"],img:"https://images.pexels.com/photos/29786116/pexels-photo-29786116.jpeg?auto=compress&cs=tinysrgb&w=1200"},
 {k:"Documentation",t:"LR, Invoice & POD Desk",x:"Commercial and delivery documents kept accessible from booking through closure.",l:["LR / Bilty creation","Invoice support","E-way bill information","POD archive"],img:"https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200"},
 {k:"Compliance",t:"Safety & Compliance",x:"Document checks, cargo handling standards and incident reporting for accountable movement.",l:["Driver verification","Cargo insurance","Load safety checks","Incident process"],img:"https://images.pexels.com/photos/8961131/pexels-photo-8961131.jpeg?auto=compress&cs=tinysrgb&w=1200"},
 {k:"Support",t:"Customer Operations Desk",x:"One contact point for booking updates, tracking, exceptions and delivery confirmation.",l:["24/7 escalation","WhatsApp updates","ETA support","Delivery closure"],img:"https://images.pexels.com/photos/7709287/pexels-photo-7709287.jpeg?auto=compress&cs=tinysrgb&w=1200"}
];

let styleIndex=0, auto=true, timer, locks={color:false,font:false,text:false};
const backdrop=$("#heroBackdrop"),hero=$(".hero"),dots=$("#styleDots");
styles.forEach((s,i)=>{const b=document.createElement("button");b.textContent=String(i+1).padStart(2,"0");b.onclick=()=>setStyle(i,true);dots.appendChild(b)});
function hexToRgb(h){h=h.replace("#","");if(h.length===3)h=[...h].map(x=>x+x).join("");const n=parseInt(h,16);return[(n>>16)&255,(n>>8)&255,n&255].join(",")}
function setAccent(c){document.documentElement.style.setProperty("--accent",c);document.documentElement.style.setProperty("--accent-rgb",hexToRgb(c));$("#colorPicker").value=c}
function setStyle(i,user=false){styleIndex=(i+styles.length)%styles.length;const s=styles[styleIndex];backdrop.style.backgroundImage=`url("${s.img}")`;hero.className="hero "+s.cls;if(!locks.text){$("#heroEyebrow").textContent=s.eyebrow;$("#heroTitle").textContent=s.title;$("#heroText").textContent=s.text}if(!locks.color)setAccent(s.accent);$("#styleName").textContent=`${String(styleIndex+1).padStart(2,"0")} · ${s.name}`;$$("button",dots).forEach((b,n)=>b.classList.toggle("active",n===styleIndex));if(user)restartAuto()}
function restartAuto(){clearInterval(timer);if(auto)timer=setInterval(()=>setStyle(styleIndex+1),60000)}
$("#prevStyle").onclick=()=>setStyle(styleIndex-1,true);$("#nextStyle").onclick=()=>setStyle(styleIndex+1,true);$("#autoToggle").onclick=()=>{auto=!auto;$("#autoToggle").textContent=auto?"Pause":"Play";restartAuto()}

const deptTabs=$("#departmentTabs");
departments.forEach((d,i)=>{const b=document.createElement("button");b.textContent=d.k;b.onclick=()=>setDept(i);deptTabs.appendChild(b)});
function setDept(i){const d=departments[i];$("#departmentKicker").textContent=d.k;$("#departmentTitle").textContent=d.t;$("#departmentText").textContent=d.x;$("#departmentList").innerHTML=d.l.map(x=>`<li>${x}</li>`).join("");$("#departmentImage").src=d.img;$$("button",deptTabs).forEach((b,n)=>b.classList.toggle("active",n===i))}
setDept(0);setStyle(0);restartAuto();

$$(".tool-tabs button").forEach(b=>b.onclick=()=>{$$(".tool-tabs button").forEach(x=>x.classList.remove("active"));b.classList.add("active");$$(".tool-panel").forEach(x=>x.classList.remove("active"));$("#"+b.dataset.tool).classList.add("active")});

function waOpen(message){window.open(`https://wa.me/${WA}?text=${encodeURIComponent(message)}`,"_blank")}
$("#quotePanel").onsubmit=e=>{e.preventDefault();const f=new FormData(e.currentTarget);waOpen(`Freight quote request\nPickup: ${f.get("pickup")}\nDelivery: ${f.get("delivery")}\nLoad: ${f.get("load")}\nWeight: ${f.get("weight")}\nDate: ${f.get("date")}\nPhone: ${f.get("phone")}`)}
$("#trackPanel").onsubmit=e=>{e.preventDefault();alert("Tracking demo: connect this form to the client's LR tracking system or API.")}
$("#contactForm").onsubmit=e=>{e.preventDefault();const f=new FormData(e.currentTarget);waOpen(`Logistics enquiry\nName: ${f.get("name")}\nCompany: ${f.get("company")}\nPhone: ${f.get("phone")}\nRequirement: ${f.get("requirement")}\nMessage: ${f.get("message")}`)}

$("#studioToggle").onclick=()=>{const p=$("#studioPanel");p.classList.toggle("open");$("#studioToggle").setAttribute("aria-expanded",p.classList.contains("open"))}
const named={blue:"#1457ff",teal:"#0c9b74",green:"#18a558",orange:"#ff6a00",red:"#db2738",purple:"#7a4dff",gold:"#d4a017",cyan:"#00a3c7",pink:"#e34f6f",black:"#111827"};
$("#colorSearch").onchange=e=>{const v=e.target.value.trim().toLowerCase();const c=named[v]||(/^#[0-9a-f]{6}$/i.test(v)?v:null);if(c)setAccent(c)}
$("#colorPicker").oninput=e=>setAccent(e.target.value);
$("#lockColor").onclick=e=>{locks.color=!locks.color;e.target.classList.toggle("locked",locks.color);e.target.textContent=locks.color?"Color Locked":"Lock Color"}
$("#fontSelect").onchange=e=>document.documentElement.style.setProperty("--font",e.target.value);
$("#fontSearch").onchange=e=>{const v=e.target.value.trim();if(v)document.documentElement.style.setProperty("--font",`${v}, Arial, sans-serif`)};
$("#lockFont").onclick=e=>{locks.font=!locks.font;e.target.classList.toggle("locked",locks.font);e.target.textContent=locks.font?"Font Locked":"Lock Font"}
$("#lockText").onclick=e=>{locks.text=!locks.text;e.target.classList.toggle("locked",locks.text);e.target.textContent=locks.text?"Text Locked":"Lock Text"}
$("#modeToggle").onclick=e=>{const dark=document.documentElement.dataset.mode!=="dark";document.documentElement.dataset.mode=dark?"dark":"light";e.target.textContent=dark?"Light Mode":"Dark Mode"}

$("#navToggle").onclick=()=>{const n=$("#navLinks");n.classList.toggle("open");$("#navToggle").setAttribute("aria-expanded",n.classList.contains("open"))}
$$(".nav-links a").forEach(a=>a.onclick=()=>$("#navLinks").classList.remove("open"));

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.12});
$$(".reveal").forEach(x=>io.observe(x));
const countIO=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,target=+el.dataset.count;let n=0;const step=Math.max(1,Math.ceil(target/50));const id=setInterval(()=>{n=Math.min(target,n+step);el.textContent=n+(target>=50?"+":"");if(n>=target)clearInterval(id)},25);countIO.unobserve(el)}),{threshold:.6});
$$("[data-count]").forEach(x=>countIO.observe(x));
