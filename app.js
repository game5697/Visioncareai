const $ = (s) => document.querySelector(s);
const translations = {
mr: {
personal:"तुमची वैयक्तिक आरोग्य जागा",welcome:"डोळ्यांची काळजी, रोजच्या सवयींमधून.",intro:"लहान reminders, संतुलित आहार आणि हलकी विश्रांती — रोज स्वतःसाठी.",startRoutine:"आजची दिनचर्या सुरू करा",setAlarm:"अलार्म सेट करा",today:"आजचा दिवस",yourRoutine:"तुमची वैयक्तिक दिनचर्या",completed:"पूर्ण केले",dailyHabits:"आजच्या सवयी",nextReminder:"पुढील सूचना",scheduled:"नियोजित reminder",dailyPlan:"DAILY PLAN",routineTitle:"आजची दिनचर्या", "15min":"15 मिनिटे",morningYoga:"सकाळची हलकी Yoga Routine",routineDesc:"शरीर रिलॅक्स करा आणि डोळ्यांना विश्रांती द्या.",step1:"हलके स्ट्रेचिंग",step1d:"मान व खांदे सावकाश हलवा · 3 मिनिटे",step2:"शांत श्वास",step2d:"नैसर्गिक श्वास घ्या; श्वास रोखू नका · 3 मिनिटे",step3:"सोपे योगासन",step3d:"ताडासन किंवा आरामदायी स्ट्रेच · 5 मिनिटे",step4:"दूर पाहून विश्रांती",step4d:"दूरच्या वस्तूकडे पाहा आणि नैसर्गिकपणे पापण्या लवा · 2 मिनिटे",step5:"शांत बसा",step5d:"डोळे न दाबता आराम करा · 2 मिनिटे",quickTip:"QUICK EYE BREAK",tipText:"प्रत्येक 20 मिनिटांनी, 20 फूट दूर असलेल्या वस्तूकडे किमान 20 सेकंद पाहा.",startBreak:"20 सेकंदांचा ब्रेक सुरू करा",reminderCenter:"REMINDER CENTER",alarmTitle:"तुमचे अलार्म",localSave:"या डिव्हाइसवर सेव्ह",alarmExplain:"वेळ निवडा. वेबसाइट उघडी असताना ती वेळ झाल्यावर सूचना दिसेल. Browser notifications साठी परवानगी द्या.",activity:"कशासाठी?",time:"वेळ",addAlarm:"+ अलार्म जोडा",alarmNote:"टीप: ब्राउझर/फोनची battery restrictions, notification permission आणि इंटरनेट यामुळे सूचना उशिरा येऊ शकतात. वेबसाइट बंद असताना अचूक alarm साठी स्वतंत्र push-server आवश्यक आहे.",nutrition:"NUTRITION",dietTitle:"डोळ्यांसाठी संतुलित आहार",leafy:"हिरव्या पालेभाज्या",leafyDesc:"पालक, मेथी — lutein आणि zeaxanthin चे स्रोत.",carrot:"गाजर व रंगीत भाज्या",carrotDesc:"गाजर, रताळे — beta-carotene / vitamin A चे स्रोत.",fruit:"फळे",fruitDesc:"आवळा, पेरू, पपई — vitamin C आणि इतर पोषक घटक.",nuts:"सुका मेवा व बिया",nutsDesc:"बदाम, अक्रोड, जवस — चांगले fats आणि vitamin E.",omega:"Omega-3 स्रोत",omegaDesc:"मासे किंवा जवस/चिया बिया — संतुलित आहाराचा भाग.",balanced:"संतुलित जेवण",balancedDesc:"डाळ, कडधान्ये, धान्ये आणि विविध भाज्या.",dietNote:"आहार एकूण आरोग्यास मदत करतो; चष्म्याचा नंबर, मोतीबिंदू किंवा इतर डोळ्यांचे आजार बरे करत नाही. वैयक्तिक आहारासाठी डॉक्टर/आहारतज्ज्ञांचा सल्ला घ्या.",traditional:"TRADITIONAL KNOWLEDGE",ayurvedaTitle:"आयुर्वेद आणि सुरक्षितता",tradition:"परंपरागत माहिती",traditionText:"सुश्रुत संहिता आणि अष्टांगहृदयात नेत्रविषयक पारंपरिक वर्णने आहेत. ती ऐतिहासिक/परंपरागत माहिती म्हणून वाचा; आधुनिक वैद्यकीय निदानाचा पर्याय समजू नका.",safetyTitle:"डोळ्यांत घरगुती पदार्थ टाकू नका",safetyText:"त्रिफळा पाणी, मध, तूप, गुलाबपाणी किंवा घरगुती वनौषधींचे मिश्रण डोळ्यांत टाकू नका. संसर्ग किंवा इजा होऊ शकते.",important:"IMPORTANT",whenHelp:"कधी तातडीने मदत घ्यावी?",urgentText:"अचानक दृष्टी कमी होणे, तीव्र डोळेदुखी, प्रकाशाचे चमकणे/नवीन तरंगते डाग, पडद्यासारखी सावली, डोळ्याला इजा किंवा रसायन जाणे — त्वरित नेत्रतज्ज्ञ किंवा आपत्कालीन सेवेकडे जा.",footer:"Wellness companion · वैद्यकीय निदान किंवा उपचार नाही."
},
en: {
personal:"YOUR PERSONAL WELLNESS SPACE",welcome:"Care for your eyes, one daily habit at a time.",intro:"Small reminders, balanced food and gentle breaks — make time for yourself.",startRoutine:"Start today's routine",setAlarm:"Set reminders",today:"Today",yourRoutine:"Your personal routine",completed:"Completed",dailyHabits:"Today's habits",nextReminder:"Next reminder",scheduled:"Scheduled reminder",dailyPlan:"DAILY PLAN",routineTitle:"Today's routine","15min":"15 minutes",morningYoga:"Gentle morning yoga routine",routineDesc:"Relax your body and give your eyes a rest.",step1:"Gentle stretching",step1d:"Move your neck and shoulders slowly · 3 min",step2:"Calm breathing",step2d:"Breathe naturally; do not hold your breath · 3 min",step3:"Simple yoga pose",step3d:"Tadasana or comfortable stretching · 5 min",step4:"Look into the distance",step4d:"Look at a distant object and blink naturally · 2 min",step5:"Sit quietly",step5d:"Relax without pressing your eyes · 2 min",quickTip:"QUICK EYE BREAK",tipText:"Every 20 minutes, look at something 20 feet away for at least 20 seconds.",startBreak:"Start 20-second break",reminderCenter:"REMINDER CENTER",alarmTitle:"Your reminders",localSave:"Saved on this device",alarmExplain:"Choose a time. When this website is open, it can alert you at that time. Allow browser notifications.",activity:"Reminder title",time:"Time",addAlarm:"+ Add reminder",alarmNote:"Note: Browser/phone battery restrictions, notification permission and internet connectivity can delay alerts. Exact alarms while the site is closed require a separate push server.",nutrition:"NUTRITION",dietTitle:"Balanced food for eye health",leafy:"Leafy greens",leafyDesc:"Spinach and fenugreek provide lutein and zeaxanthin.",carrot:"Carrots and colorful vegetables",carrotDesc:"Carrots and sweet potatoes provide beta-carotene / vitamin A.",fruit:"Fruits",fruitDesc:"Amla, guava and papaya provide vitamin C and other nutrients.",nuts:"Nuts and seeds",nutsDesc:"Almonds, walnuts and flaxseed provide healthy fats and vitamin E.",omega:"Omega-3 sources",omegaDesc:"Fish or flax/chia seeds can be part of a balanced diet.",balanced:"Balanced meals",balancedDesc:"Include lentils, beans, grains and a variety of vegetables.",dietNote:"Food supports general health; it does not reverse a glasses prescription or cure cataracts or other eye diseases. Ask a clinician or dietitian for personal dietary advice.",traditional:"TRADITIONAL KNOWLEDGE",ayurvedaTitle:"Ayurveda and safety",tradition:"Traditional knowledge",traditionText:"The Sushruta Samhita and Ashtanga Hridaya contain traditional descriptions related to the eyes. Read them as historical/traditional knowledge, not as a substitute for modern diagnosis.",safetyTitle:"Do not put homemade substances in your eyes",safetyText:"Do not put triphala water, honey, ghee, rose water or homemade herbal mixtures into your eyes. They may cause infection or injury.",important:"IMPORTANT",whenHelp:"When to seek urgent care",urgentText:"Sudden vision loss, severe eye pain, flashes/new floaters, a curtain-like shadow, eye injury or chemical exposure require urgent eye care.",footer:"Wellness companion · Not a medical diagnosis or treatment."
}};
let lang = localStorage.getItem("vc_lang") || "mr";
let alarms = JSON.parse(localStorage.getItem("vc_alarms") || "[]");
const todayKey = new Date().toISOString().slice(0,10);
let tasks = JSON.parse(localStorage.getItem("vc_tasks_"+todayKey) || "[false,false,false,false,false]");
let notified = new Set();
function t(key){return translations[lang][key] || key}
function applyLanguage(){
 document.documentElement.lang = lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n; if(translations[lang][key]) el.textContent=translations[lang][key]});
 $("#langBtn").textContent = lang==="mr" ? "मराठी / EN" : "English / मराठी";
 $("#notifyBtn").textContent = lang==="mr" ? "सूचना सुरू करा" : "Enable alerts";
 $("#alarmTitleInput").placeholder = lang==="mr" ? "उदा. Morning yoga" : "e.g. Morning yoga";
 renderAlarms(); updateStats();
}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),3200)}
function saveAlarms(){localStorage.setItem("vc_alarms",JSON.stringify(alarms));renderAlarms();updateStats()}
function renderAlarms(){
 const box=$("#alarmList");box.innerHTML="";
 if(!alarms.length){box.innerHTML=`<p class="muted">${lang==="mr"?"अजून अलार्म जोडलेला नाही.":"No reminders added yet."}</p>`;return}
 alarms.sort((a,b)=>a.time.localeCompare(b.time)).forEach((a,i)=>{
 const row=document.createElement("div");row.className="alarm-row";
 const title=document.createElement("div");const b=document.createElement("b");b.textContent=a.title;const sm=document.createElement("small");sm.textContent=lang==="mr"?"दररोज":"Every day";title.append(b,sm);
 const tm=document.createElement("time");tm.textContent=a.time;
 const del=document.createElement("button");del.className="delete";del.textContent=lang==="mr"?"काढा":"Remove";del.onclick=()=>{alarms=alarms.filter(x=>x.id!==a.id);saveAlarms()};
 row.append(title,tm,del);box.append(row);
 });
}
function updateStats(){
 $("#todayDate").textContent=new Intl.DateTimeFormat(lang==="mr"?"mr-IN":"en-IN",{day:"numeric",month:"short",year:"numeric"}).format(new Date());
 const done=tasks.filter(Boolean).length;$("#doneCount").textContent=done;
 $("#progressBar").style.width=(done/5*100)+"%";$("#progressText").textContent=(done/5*100)+"% "+(lang==="mr"?"पूर्ण":"completed");
 const now=new Date(), current=now.toTimeString().slice(0,5);
 const next=alarms.filter(a=>a.time>current).sort((a,b)=>a.time.localeCompare(b.time))[0] || alarms.sort((a,b)=>a.time.localeCompare(b.time))[0];
 $("#nextAlarm").textContent=next?next.time:"—";
}
document.querySelectorAll(".task").forEach(el=>{el.checked=!!tasks[Number(el.dataset.task)];el.addEventListener("change",()=>{tasks[Number(el.dataset.task)]=el.checked;localStorage.setItem("vc_tasks_"+todayKey,JSON.stringify(tasks));updateStats()})});
$("#langBtn").addEventListener("click",()=>{lang=lang==="mr"?"en":"mr";localStorage.setItem("vc_lang",lang);applyLanguage()});
$("#alarmForm").addEventListener("submit",e=>{e.preventDefault();const title=$("#alarmTitleInput").value.trim(),time=$("#alarmTime").value;if(!title||!time)return;alarms.push({id:Date.now(),title,time});saveAlarms();$("#alarmTitleInput").value="";toast(lang==="mr"?"अलार्म सेव्ह झाला.":"Reminder saved.")});
$("#notifyBtn").addEventListener("click",async()=>{
 if(!("Notification" in window)){toast(lang==="mr"?"या browser मध्ये notifications उपलब्ध नाहीत.":"Notifications are not supported in this browser.");return}
 const p=await Notification.requestPermission();
 toast(p==="granted"?(lang==="mr"?"सूचना परवानगी सुरू झाली.":"Notifications enabled."):(lang==="mr"?"सूचना परवानगी मिळाली नाही.":"Notification permission not granted."));
});
function checkAlarms(){
 if(Notification.permission!=="granted")return;
 const now=new Date(),stamp=now.toISOString().slice(0,10)+" "+now.toTimeString().slice(0,5);
 alarms.forEach(a=>{if(a.time===now.toTimeString().slice(0,5)&&!notified.has(stamp+" "+a.id)){notified.add(stamp+" "+a.id);const opts={body:a.title,icon:"icon.svg",tag:"vc-"+a.id};
 navigator.serviceWorker?.ready.then(reg=>reg.showNotification("VisionCare AI",opts)).catch(()=>{try{new Notification("VisionCare AI",opts)}catch(e){}});
 toast("⏰ "+a.title)}});
 updateStats();
}
setInterval(checkAlarms,10000);
$("#breakBtn").addEventListener("click",()=>{let n=20;$("#breakTimer").textContent=n+"s";$("#breakBtn").disabled=true;const id=setInterval(()=>{n--;$("#breakTimer").textContent=n+"s";if(n<=0){clearInterval(id);$("#breakTimer").textContent="✓";$("#breakBtn").disabled=false;toast(lang==="mr"?"छान! ब्रेक पूर्ण झाला.":"Great! Break complete.")}},1000)});
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
applyLanguage();setInterval(updateStats,30000);
