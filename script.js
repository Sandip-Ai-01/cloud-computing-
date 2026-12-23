const questionBank = [
{q:"Cloud computing ka sabse sahi meaning kya hai?",o:["Internet ke through computing services use karna","Sirf computer ko clean karna","Computer ko bina electricity chalana","Only offline gaming"],a:0,e:"Cloud computing mein servers, storage, databases aur software jaise resources Internet ke through milte hain."},
{q:"Google Drive kis type ki cloud service ka common example hai?",o:["IaaS","PaaS","SaaS","Private hardware"],a:2,e:"Google Drive ready-to-use software hai jise user browser/app se use karta hai; isliye SaaS."},
{q:"AWS EC2 mainly kya provide karta hai?",o:["Ready-made email inbox","Virtual computing server","Only photo editing","Physical keyboard"],a:1,e:"Amazon EC2 virtual machines/compute instances provide karta hai, jo IaaS ka example hai."},
{q:"Google App Engine kis service model ka example hai?",o:["SaaS","PaaS","IaaS","Community network"],a:1,e:"PaaS developers ko application build aur deploy karne ke liye managed platform deta hai."},
{q:"Public Cloud ki best analogy kaunsi hai?",o:["Personal bedroom","Public bus shared by passengers","Personal locker","Private garden"],a:1,e:"Public cloud provider ka infrastructure multiple customers use karte hain, logically isolated environment mein."},
{q:"Private Cloud ka main feature kya hai?",o:["Dedicated to one organization","Everyone can access all data","No security controls","Only mobile phones use it"],a:0,e:"Private cloud ek organization ke dedicated use ke liye hota hai."},
{q:"Public aur Private Cloud ke combination ko kya kehte hain?",o:["Community cloud","Hybrid cloud","Local cloud","Single cloud"],a:1,e:"Hybrid cloud public aur private cloud environments ko combine karta hai."},
{q:"Community Cloud ka use kaun kar sakta hai?",o:["Organizations with shared requirements","Only one home user","Only gaming consoles","Anyone without rules"],a:0,e:"Community cloud similar objectives, policies ya compliance needs wali organizations share karti hain."},
{q:"Cloud computing ka ek major advantage kya hai?",o:["Resources ko demand ke hisaab se scale karna","Always buy physical servers","No Internet ever needed","Data cannot be backed up"],a:0,e:"Scalability se demand badhne ya ghatne par resources adjust kiye ja sakte hain."},
{q:"Cloud computing ka possible disadvantage kya hai?",o:["Internet dependency","Unlimited free resources always","No provider downtime possible","No recurring cost"],a:0,e:"Cloud services access karne ke liye generally reliable Internet connection chahiye."},
{q:"IaaS ka full form kya hai?",o:["Internet as a System","Infrastructure as a Service","Information as a Software","Integration as a Server"],a:1,e:"IaaS = Infrastructure as a Service."},
{q:"PaaS ka full form kya hai?",o:["Platform as a Service","Program as a Server","Private application and Storage","Processing as a System"],a:0,e:"PaaS = Platform as a Service."},
{q:"SaaS ka full form kya hai?",o:["Storage as a Server","Software as a Service","System as a Software","Security as a Service"],a:1,e:"SaaS = Software as a Service."},
{q:"IaaS mein customer aam taur par kya manage karta hai?",o:["Operating system and applications","Physical data center building","Cloud provider's power supply","Provider's physical network cables"],a:0,e:"IaaS provider hardware/infrastructure manage karta hai; customer OS, middleware, runtime, apps aur data manage karta hai."},
{q:"SaaS mein user ko generally kya milta hai?",o:["Ready-to-use application","Raw physical server only","Bare metal hardware","Network cable"],a:0,e:"SaaS mein complete application use karne ko milta hai, jaise Gmail."},
{q:"CPU ka primary function kya hai?",o:["Instructions process/execute karna","Permanent files store karna","Internet cable banana","Screen clean karna"],a:0,e:"CPU instructions execute karta hai aur calculations/control operations perform karta hai."},
{q:"RAM kis type ki memory hai?",o:["Temporary/volatile memory","Permanent optical storage","Network device","Output device"],a:0,e:"RAM currently running programs aur active data ko temporarily hold karti hai; power off par data lose hota hai."},
{q:"SSD aur HDD ka primary purpose kya hai?",o:["Long-term data storage","Only calculations","Wireless communication","Display graphics only"],a:0,e:"SSD/HDD files, applications aur operating system ko long-term store karte hain."},
{q:"GPU ka use kis task mein especially helpful hota hai?",o:["Parallel processing, graphics aur AI workloads","Typing letters only","Charging battery","Routing every email manually"],a:0,e:"GPU many operations parallel process kar sakta hai, isliye graphics aur AI training mein useful hai."},
{q:"Networking ka main purpose kya hai?",o:["Devices ko connect karke data communicate karwana","Only data print karna","CPU temperature badhana","Files ko automatically delete karna"],a:0,e:"Networking computers, servers aur devices ke beech communication enable karti hai."},
{q:"Application kya hoti hai?",o:["User ka task perform karne wala software","Only a storage chip","A type of cable","Electricity supply"],a:0,e:"Application specific user tasks perform karti hai, jaise student portal ya Gmail."},
{q:"Cloud application mein Data ka matlab kya hai?",o:["Stored information such as marks and attendance","Only monitor brightness","Internet speed","CPU fan"],a:0,e:"Data application dwara store/process ki jaane wali information hoti hai."},
{q:"Runtime environment ka kaam kya hai?",o:["Application code execute karne ka environment dena","Only files print karna","Physical server manufacture karna","Internet bill pay karna"],a:0,e:"Node.js, Java Runtime aur Python runtime code execution environment provide karte hain."},
{q:"Middleware ka main role kya hai?",o:["Different software components/services ko connect karna","Only screen display karna","RAM ko physical banana","Power backup dena"],a:0,e:"Middleware applications, services aur databases ke beech communication/integration mein help karta hai."},
{q:"Operating System ka example kaunsa hai?",o:["Linux","Google Drive","Amazon S3","Wi-Fi router"],a:0,e:"Linux ek operating system hai jo hardware aur software resources manage karta hai."},
{q:"Virtualization kya enable karti hai?",o:["One physical machine par multiple virtual machines chalana","Only one file rename karna","Internet ko stop karna","Monitor ko touch screen banana"],a:0,e:"Virtualization physical computing resources ko multiple logical/virtual environments mein divide karti hai."},
{q:"Hypervisor ka function kya hai?",o:["Virtual machines create aur manage karna","Email send karna","Web page design karna","Data entry karna"],a:0,e:"Hypervisor VMs ko create, run aur manage karta hai."},
{q:"Server kya hota hai?",o:["Client ko services/resources provide karne wala computer ya software","Only a keyboard","A type of printer paper","A mobile charger"],a:0,e:"Server client requests receive karke services ya data provide karta hai."},
{q:"Cloud storage ka example kaunsa hai?",o:["Amazon S3","CPU register","HDMI cable","Mouse pad"],a:0,e:"Amazon S3 cloud object storage service hai."},
{q:"Student portal par marks save karne ke liye sabse relevant resource kya hai?",o:["Storage/database","Speaker","Webcam","Keyboard light"],a:0,e:"Marks ko persistently store karne ke liye storage aur database use hote hain."},
{q:"Cloud provider ka example kaunsa hai?",o:["Microsoft Azure","MS Paint","Notepad","Bluetooth speaker"],a:0,e:"Microsoft Azure ek cloud computing platform/provider hai."},
{q:"Netflix ko cloud-based service example kyun kaha ja sakta hai?",o:["Users Internet se video streaming access karte hain","It works only without servers","It is a physical hard disk","It is an operating system"],a:0,e:"Netflix online service hai jo Internet ke through video content deliver karti hai."},
{q:"College ke sensitive student records ke liye dedicated cloud environment kaunsa ho sakta hai?",o:["Private Cloud","Public bus","Open public Wi-Fi","Shared gaming PC"],a:0,e:"Private cloud dedicated control aur organization-specific policies provide kar sakta hai."},
{q:"Agar college sensitive records private cloud mein aur public website public cloud mein rakhe, to model kya hai?",o:["Hybrid Cloud","Community Cloud only","SaaS only","Offline computing"],a:0,e:"Private aur public cloud ka combined use Hybrid Cloud hai."},
{q:"IaaS, PaaS aur SaaS mein user ko sabse zyada ready-made application kaun deta hai?",o:["SaaS","IaaS","PaaS","Bare metal"],a:0,e:"SaaS mein provider ready-to-use application deliver karta hai."},
{q:"PaaS ka primary target user kaun hota hai?",o:["Application developer","Only end-user who reads email","Hardware electrician only","Printer operator"],a:0,e:"PaaS developers ko infrastructure manage kiye bina application develop/deploy karne deta hai."},
{q:"Cloud scalability ka matlab kya hai?",o:["Workload ke according resources increase/decrease karna","Data ko alphabetically sort karna","Monitor size badhana","Password ko print karna"],a:0,e:"Scalability demand ke hisaab se computing capacity adjust karne ki ability hai."},
{q:"Cloud vendor lock-in ka kya meaning hai?",o:["Provider change karna difficult ya costly ho sakta hai","User ka laptop lock ho jana","Cloud ka password bhoolna","Server room ka physical lock"],a:0,e:"Vendor lock-in mein services/data ko doosre provider par migrate karna difficult ya expensive ho sakta hai."},
{q:"Online exam mein 500 students ek saath login karte hain. Requests process karne mein kaunsa resource important hai?",o:["CPU and RAM","Only printer ink","Only speaker","Desk fan"],a:0,e:"CPU requests process karta hai aur RAM active sessions/application data handle karti hai."},
{q:"Cloud architecture mein Internet request ko server tak pahunchane mein kaunsa component help karta hai?",o:["Networking","Runtime","Application data","GPU fan"],a:0,e:"Networking devices aur servers ke beech data transfer enable karti hai."}
,{q:"Cloud computing mein on-demand self-service ka kya meaning hai?",o:["User zarurat par khud resources provision kar sakta hai","Provider har request ko manually approve karta hai","Resources sirf office hours mein milte hain","User ko physical server kharidna hota hai"],a:0,e:"On-demand self-service ka matlab user portal/API se zarurat ke samay computing resources le sakta hai."}
,{q:"Cloud mein resource pooling ka kya meaning hai?",o:["Provider resources ko multiple customers ke liye share karta hai","Har customer ko poora data center milta hai","Data ko recycle bin mein bhejna","Only one user can access cloud"],a:0,e:"Resource pooling mein provider shared infrastructure ko multiple customers ko serve karne ke liye allocate karta hai."}
,{q:"Rapid elasticity ka matlab kya hai?",o:["Resources ko jaldi scale up ya down kar pana","Internet cable ko stretch karna","Data ko compress karna","Server ko physically move karna"],a:0,e:"Rapid elasticity demand badhne ya ghatne par resources ko quickly adjust karne ki capability hai."}
,{q:"Measured service ka simple meaning kya hai?",o:["Resource usage monitor aur measure hota hai","Cloud service hamesha free hoti hai","User ko usage dekhne nahi milta","Only hardware ka weight measure hota hai"],a:0,e:"Measured service mein CPU, storage, bandwidth ya usage ko monitor kiya ja sakta hai; billing usage par based ho sakti hai."}
,{q:"Cloud data center kya hota hai?",o:["Servers, storage aur networking equipment wali facility","Only ek personal laptop","Mobile application ka icon","Internet browser ka tab"],a:0,e:"Data center ek facility hai jahan computing, storage aur networking infrastructure rakha jata hai."}
,{q:"Load balancer ka primary kaam kya hai?",o:["Incoming traffic ko multiple servers mein distribute karna","Password create karna","Files ko permanently delete karna","CPU ko manufacture karna"],a:0,e:"Load balancer requests ko available servers mein distribute karke performance aur availability improve karta hai."}
,{q:"Cloud backup ka main purpose kya hai?",o:["Data loss ke case mein copy se recovery karna","Internet speed double karna","RAM ko permanent banana","Application ka colour change karna"],a:0,e:"Backup data ki extra copy hoti hai jisse accidental deletion ya failure ke baad recovery possible hoti hai."}
,{q:"Cloud security mein authentication ka kya role hai?",o:["User ki identity verify karna","Data ko print karna","Network cable connect karna","Storage capacity badhana"],a:0,e:"Authentication verify karta hai ki login karne wala user wahi hai jo woh claim kar raha hai."}
,{q:"Encryption ka purpose kya hai?",o:["Data ko unreadable form mein convert karke protect karna","Data ko duplicate karna","CPU speed measure karna","Server ko restart karna"],a:0,e:"Encryption data ko coded form mein badalta hai taaki unauthorized person use easily na padh sake."}
,{q:"IoT devices cloud se data bhejne ke liye aam taur par kis cheez ka use karte hain?",o:["Network/Internet connectivity","Only printer cartridge","Paper file","Monitor stand"],a:0,e:"IoT sensors aur devices network ke through cloud platform ko readings bhej sakte hain."}

];

document.getElementById("totalCount").textContent = questionBank.length;
const questionsEl = document.getElementById("questions");
const form = document.getElementById("quizForm");
const resultEl = document.getElementById("result");
let selected = {};
let submitted = false;
let seconds = 0;
let timerInterval;

function shuffle(arr){ 
  const copy = [...arr];
  for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}
  return copy;
}
const quiz = questionBank.map((item,index)=>{
  const opts = shuffle(item.o.map((text,i)=>({text,correct:i===item.a})));
  return {...item,opts,index};
});
function render(){
  questionsEl.innerHTML = "";
  quiz.forEach((q,i)=>{
    const card=document.createElement("section");
    card.className="question";
    const top=document.createElement("div");top.className="qtop";
    top.innerHTML=`<span>QUESTION ${String(i+1).padStart(2,"0")}</span><span>Cloud Computing</span>`;
    const title=document.createElement("p");title.className="qtext";title.textContent=q.q;
    card.append(top,title);
    q.opts.forEach((opt,j)=>{
      const label=document.createElement("label");label.className="option";
      const radio=document.createElement("input");radio.type="radio";radio.name=`q${i}`;radio.value=j;
      radio.checked=selected[i]===j;radio.disabled=submitted;
      radio.addEventListener("change",()=>{selected[i]=j;updateProgress();});
      const span=document.createElement("span");span.textContent=String.fromCharCode(65+j)+". "+opt.text;
      label.append(radio,span);card.append(label);
    });
    if(submitted){
      const chosen=q.opts[selected[i]];
      const correctIndex=q.opts.findIndex(o=>o.correct);
      [...card.querySelectorAll(".option")].forEach((label,j)=>{
        if(q.opts[j].correct)label.classList.add("correct");
        if(selected[i]===j&&!q.opts[j].correct)label.classList.add("wrong");
      });
      const exp=document.createElement("div");exp.className="explanation";
      exp.innerHTML=`<strong>${chosen&&chosen.correct?"Correct!":"Correct answer: "+q.opts[correctIndex].text}</strong><br>${q.e}`;
      card.append(exp);
    }
    questionsEl.append(card);
  });
}
function updateProgress(){
  const count=Object.keys(selected).length;
  document.getElementById("answeredCount").textContent=count;
  document.getElementById("progressBar").style.width=(count/quiz.length*100)+"%";
}
function startTimer(){
  timerInterval=setInterval(()=>{seconds++;const m=String(Math.floor(seconds/60)).padStart(2,"0");const s=String(seconds%60).padStart(2,"0");document.getElementById("timer").textContent=`${m}:${s}`;},1000);
}
form.addEventListener("submit",e=>{
  e.preventDefault();if(submitted)return;
  if(!document.getElementById("studentName").value.trim()){alert("Please enter student name.");document.getElementById("studentName").focus();return;}
  if(!document.getElementById("studentBranch").value){alert("Please select your branch.");document.getElementById("studentBranch").focus();return;}
  const unanswered=quiz.length-Object.keys(selected).length;
  if(unanswered && !confirm(`${unanswered} question(s) are unanswered. Submit anyway?`))return;
  submitted=true;clearInterval(timerInterval);
  const score=quiz.reduce((sum,q,i)=>sum+(q.opts[selected[i]]?.correct?1:0),0);
  const percent=Math.round(score/quiz.length*100);
  render();
  resultEl.classList.remove("hidden");
  const studentName = document.getElementById("studentName").value.trim();
  const studentBranch = document.getElementById("studentBranch").value;
  resultEl.innerHTML=`<h2>Test Result</h2><p><strong>Name:</strong> ${studentName} &nbsp; | &nbsp; <strong>Branch:</strong> ${studentBranch}</p><div class="score">${score} / ${quiz.length}</div><p><strong>${percent}%</strong> score • Time taken: ${document.getElementById("timer").textContent}</p><p>${percent>=80?"Excellent work! Your cloud concepts are strong.":percent>=50?"Good effort! Revise the explanations and try again.":"Keep practising. Read the explanations and retake the test."}</p><p>Green options show the correct answers. Red options show your incorrect selections.</p>`;
  resultEl.scrollIntoView({behavior:"smooth"});
  document.querySelector(".primary").disabled=true;
});
document.getElementById("resetBtn").addEventListener("click",()=>{
  if(!confirm("Reset the test and shuffle questions/options again?"))return;
  selected={};submitted=false;seconds=0;clearInterval(timerInterval);
  document.getElementById("timer").textContent="00:00";
  document.querySelector(".primary").disabled=false;
  resultEl.classList.add("hidden");resultEl.innerHTML="";
  const fresh=shuffle(questionBank);
  quiz.splice(0,quiz.length,...fresh.map((item,index)=>{
    const opts=shuffle(item.o.map((text,i)=>({text,correct:i===item.a})));
    return {...item,opts,index};
  }));
  render();updateProgress();startTimer();window.scrollTo({top:0,behavior:"smooth"});
});
render();updateProgress();startTimer();
