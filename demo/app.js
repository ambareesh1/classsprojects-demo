'use strict';
const CONTACT_CONFIG={whatsappNumber:''}; // Set the verified business number with country code before enabling direct business chat.
const ICONS={"project": "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><path d=\"M14 17.5h7m-3.5-3.5v7\"/>", "chip": "<rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4\"/><rect x=\"9\" y=\"9\" width=\"6\" height=\"6\" rx=\"1\"/>", "print": "<path d=\"m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10m-4.5-17.5 9 5\"/>", "automate": "<path d=\"M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>", "user": "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21v-2a8 8 0 0 1 16 0v2\"/>", "bag": "<path d=\"M5 7h14l1 14H4zM8 7V6a4 4 0 0 1 8 0v1\"/>", "search": "<circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m16 16 5 5\"/>", "home": "<path d=\"m3 10 9-7 9 7v11h-6v-7H9v7H3z\"/>", "menu": "<path d=\"M4 6h16M4 12h16M4 18h16\"/>", "code": "<path d=\"m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18\"/>", "app": "<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"3\"/><path d=\"M10 18h4M10 5h4\"/>", "check": "<path d=\"m5 12 4 4L19 6\"/>", "network": "<circle cx=\"12\" cy=\"5\" r=\"3\"/><circle cx=\"5\" cy=\"18\" r=\"3\"/><circle cx=\"19\" cy=\"18\" r=\"3\"/><path d=\"m10.5 8-4 7m7-7 4 7M8 18h8\"/>", "bolt": "<path d=\"m13 2-9 12h7l-1 8 10-13h-7z\"/>"};
function icon(name){return `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]||ICONS.project}</svg>`}
const IMG={board:'https://upload.wikimedia.org/wikipedia/commons/3/38/Arduino_Uno_-_R3.jpg',esp32:'https://upload.wikimedia.org/wikipedia/commons/2/20/ESP32_Espressif_ESP-WROOM-32_Dev_Board.jpg',sensor:'https://upload.wikimedia.org/wikipedia/commons/9/99/SparkFun_HC-SR04_Ultrasonic-Sensor_13959-01a.jpg',robot:'https://upload.wikimedia.org/wikipedia/commons/e/e3/Dobot-_A_Robot_arm.png',printer:'https://upload.wikimedia.org/wikipedia/commons/8/8c/3D_printer_in_a_school_workshop.jpg',lab:'https://upload.wikimedia.org/wikipedia/commons/9/9b/Robot_arm_works_on_a_small_component_in_a_lab_setting.jpg',drone:'https://upload.wikimedia.org/wikipedia/commons/3/38/DJI_Phantom_4_Pro_-_03.jpg'};
const seedProducts=[
{id:'arduino-uno',title:'Arduino Uno R3 development board',category:'Development boards',price:649,stock:42,sku:'CLS-UNO-R3',image:IMG.board,description:'A versatile ATmega328P development board for learning electronics, automation and embedded programming.',specs:{Controller:'ATmega328P',Voltage:'5V',Digital:'14 I/O pins',Analog:'6 inputs'},featured:true},
{id:'esp32',title:'ESP32 Wi-Fi + Bluetooth development board',category:'Development boards',price:399,stock:68,sku:'CLS-ESP32',image:IMG.esp32,description:'Connect your sensors to the cloud. A Wi-Fi and Bluetooth board for dashboards, monitoring and connected projects.',specs:{Controller:'ESP32',Connectivity:'Wi-Fi + Bluetooth',Logic:'3.3V',Use:'IoT prototyping'},featured:true},
{id:'ultrasonic',title:'HC-SR04 ultrasonic distance sensor',category:'Sensors',price:89,stock:115,sku:'CLS-HCSR04',image:IMG.sensor,description:'Measure distance for obstacle avoidance, water-level monitoring and introductory robotics.',specs:{Supply:'5V',Range:'2–400 cm',Interface:'Trigger / Echo',Type:'Ultrasonic'},featured:true},
{id:'robot-arm',title:'Desktop robotic arm learning kit',category:'Robotics',price:18999,stock:8,sku:'CLS-ARM-KIT',image:IMG.robot,description:'Explore motion control, pick-and-place sequences and robotic automation in your lab.',specs:{Use:'Learning & prototyping',Control:'Programmable',Assembly:'Demonstration kit',Support:'Setup guidance'},featured:true},
{id:'3d-printer',title:'FDM 3D printer — learning lab edition',category:'3D Printing',price:24999,stock:5,sku:'CLS-FDM-LAB',image:IMG.printer,description:'Bring CAD designs into the physical world with an FDM printer for educational prototyping.',specs:{Process:'FDM',Material:'PLA / PETG',Use:'Educational lab',Support:'Installation available'},featured:false},
{id:'drone-kit',title:'Drone technology exploration kit',category:'Future Tech',price:15999,stock:3,sku:'CLS-DRONE-KIT',image:IMG.drone,description:'An introduction to flight systems, sensing and aerial robotics. Specifications are illustrative for this demo.',specs:{Use:'STEM demonstration',Topic:'Flight & control',Level:'Advanced',Safety:'Supervised learning'},featured:false}];
const seedProjects=[
{id:'smart-irrigation',title:'Smart irrigation & soil monitoring',category:'IoT',branch:'ECE',technology:'ESP32',difficulty:'Intermediate',budget:6500,image:IMG.esp32,description:'A connected irrigation system that waters plants when they need it, with live sensor readings.',components:['esp32','ultrasonic'],applications:'Agricultural monitoring, college demonstrations and connected greenhouse prototypes.',how:'Sensors measure soil conditions. The ESP32 compares readings with a threshold and activates irrigation. A dashboard displays readings and pump status.',featured:true},
{id:'robotic-arm',title:'Vision-guided pick & place robot',category:'Robotics',branch:'Mechanical',technology:'Robotics',difficulty:'Advanced',budget:18500,image:IMG.lab,description:'Teach a robotic arm to identify, sort and move objects through a repeatable control sequence.',components:['robot-arm','arduino-uno'],applications:'Automation labs, industrial research and final-year engineering demonstrations.',how:'A vision system identifies objects. Software estimates a target position and sends motion commands to the arm. Gripper feedback confirms the transfer.',featured:true},
{id:'obstacle-robot',title:'Obstacle-avoiding autonomous robot',category:'School',branch:'ECE',technology:'Arduino',difficulty:'Beginner',budget:3200,image:IMG.sensor,description:'Build your first mobile robot and learn how sensors turn measurements into decisions.',components:['arduino-uno','ultrasonic'],applications:'School science exhibitions, STEM workshops and introductory embedded systems labs.',how:'The ultrasonic sensor measures distance ahead. The controller stops or turns the motors when an obstacle is detected, then resumes forward travel.',featured:true},
{id:'ai-inspection',title:'AI-assisted visual inspection system',category:'AI',branch:'CSE',technology:'Python',difficulty:'Advanced',budget:22000,image:IMG.lab,description:'Explore computer vision with a prototype that classifies visible defects in sample components.',components:['esp32'],applications:'CSE final-year projects, machine vision research and manufacturing demonstrations.',how:'A camera captures an image. A trained model classifies the sample, and a dashboard shows the prediction for human review.',featured:false},
{id:'printed-gripper',title:'3D-printed adaptive robotic gripper',category:'Engineering',branch:'Mechanical',technology:'CAD',difficulty:'Intermediate',budget:8500,image:IMG.printer,description:'Design, print and test a gripper mechanism for small-object handling.',components:['robot-arm','arduino-uno'],applications:'Mechanical design, rapid prototyping and robotics research.',how:'A CAD model defines the linkage. Printed parts are assembled with an actuator, then grip range and repeatability are tested.',featured:false},
{id:'industrial-monitor',title:'Industrial condition monitoring',category:'Industrial',branch:'EEE',technology:'ESP32',difficulty:'Advanced',budget:16500,image:IMG.esp32,description:'Monitor equipment signals and explore alerts, trends and preventive maintenance dashboards.',components:['esp32','ultrasonic'],applications:'Industrial IoT demonstrations, instrumentation labs and engineering prototypes.',how:'Connected sensors capture equipment signals. Measurements are sent to a dashboard where configurable thresholds highlight abnormal conditions.',featured:false}];
const data = { products: seedProducts, projects: seedProjects, materials: ['PLA', 'PETG', 'ABS', 'Resin'] };
let filter={q:'',category:'All',branch:'All',tech:'All',difficulty:'All',budget:'All'},tab='Overview',route='/';
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),money=n=>'₹'+Number(n).toLocaleString('en-IN');
function toast(t){$('#toast').textContent=t;$('#toast').classList.add('visible');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),3200)}
function image(url,alt,cls='',eager=false){return `<img src="${esc(url)}" alt="${esc(alt)}" class="${cls}" loading="${eager?'eager':'lazy'}" decoding="async" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='assets/image-unavailable.svg'">`}
function productCard(p){return `<article class="card product"><a class="card-media" href="#/product/${p.id}">${image(p.image,p.title)}</a><div class="card-body"><div class="meta">${esc(p.category)}</div><h3><a href="#/product/${p.id}">${esc(p.title)}</a></h3><div class="stock">Illustrative product</div><div class="card-bottom"><a class="btn small outline" href="#/shop">Visit shop</a></div></div></article>`}
function projectCard(p){return `<article class="card"><a class="card-media" href="#/project/${p.id}">${image(p.image,p.title)}<span class="tag">${esc(p.difficulty)}</span></a><div class="card-body"><div class="meta">${esc(p.category)} / ${esc(p.technology)}</div><h3><a href="#/project/${p.id}">${esc(p.title)}</a></h3><p>${esc(p.description)}</p><div class="card-bottom"><span>Indicative ${money(p.budget)}</span><a class="text-link" href="#/project/${p.id}">View project</a></div></div></article>`}
function pageHead(k,title,desc){return `<div class="page-head"><div class="breadcrumb"><a href="#/">Home</a> / ${esc(k)}</div><span class="eyebrow">${esc(k)}</span><h1>${esc(title)}</h1><p>${esc(desc)}</p></div>`}
function home(){return `<div class="container"><section class="hero"><div class="hero-copy"><span class="eyebrow hero-kicker">BUILD / BUY / PRINT / AUTOMATE</span><h1>Have an idea?<br><em>We build it.</em></h1><p>From your first circuit to your final-year breakthrough. Explore projects, find components, and make something that matters.</p><div class="button-row"><a class="btn blue" href="#/projects">${icon('project')}Explore projects</a><a class="btn outline" href="#/shop">${icon('bag')}Shop components</a></div><div class="proof"><span><b>${icon('check')}Custom builds</b>Made around your idea</span><span><b>${icon('check')}Technical support</b>From concept to completion</span></div></div><div class="hero-visual">${image(IMG.lab,'Robotics and engineering at work','',true)}<div class="hero-image-label"><span>ENGINEERING IN ACTION</span><b>Ideas become real here.</b></div><div class="floating-card"><span class="symbol">${icon('chip')}</span><span><strong>From idea to working build.</strong>Electronics · Software · Prototyping</span></div><a class="hero-component" href="#/product/esp32">${image(IMG.esp32,'ESP32 development board')}<span><small>YOUR NEXT BUILD STARTS HERE</small><b>ESP32 development board</b><span>Explore connected possibilities</span></span></a><div class="hero-caption"><small>ROBOTICS / AUTOMATION / INNOVATION</small><h3>Make your next idea move.</h3><a href="#/project/robotic-arm">Discover the project</a></div></div></section><div class="ways"><a class="way" href="#/projects"><span class="way-icon">${icon('project')}</span><div><b>Build a project</b><span>School, engineering & AI</span></div></a><a class="way" href="#/shop"><span class="way-icon">${icon('chip')}</span><div><b>Buy components</b><span>Electronics & robotics</span></div></a><a class="way" href="#/printing"><span class="way-icon">${icon('print')}</span><div><b>Print your design</b><span>Parts, models & prototypes</span></div></a><a class="way" href="#/services"><span class="way-icon">${icon('automate')}</span><div><b>Automate an idea</b><span>Industrial, digital & IoT</span></div></a></div><section class="section"><div class="section-header"><div><span class="eyebrow">Start with a possibility</span><h2>Projects worth building.</h2><p>Find an idea that fits your interests, skills and budget.</p></div><a class="text-link" href="#/projects">All projects</a></div><div class="grid">${data.projects.filter(p=>p.featured).slice(0,3).map(projectCard).join('')}</div></section></div><section class="shop-band section"><div class="container"><div class="section-header"><div><span class="eyebrow">Your workbench essentials</span><h2>Small parts. Big possibilities.</h2><p>Boards, sensors and kits for your next build.</p></div><a class="text-link" href="#/shop">Visit the shop</a></div><div class="grid four">${data.products.filter(p=>p.featured).slice(0,4).map(productCard).join('')}</div></div></section><div class="container"><section class="section" style="padding-top:55px"><div class="section-header"><div><span class="eyebrow">What comes next</span><h2>Explore the edge of technology.</h2></div><a class="text-link" href="#/future">Future Tech</a></div><div class="grid"><a class="card" href="#/future"><div class="card-media">${image(IMG.drone,'Drone technology')}</div><div class="card-body"><div class="meta">Drones & smart systems</div><h3>Take your ideas further.</h3></div></a><a class="card" href="#/printing"><div class="card-media">${image(IMG.printer,'Educational 3D printer')}</div><div class="card-body"><div class="meta">3D printing</div><h3>From CAD to something you can hold.</h3></div></a><a class="card" href="#/services"><div class="card-media">${image(IMG.esp32,'Connected electronics development board')}</div><div class="card-body"><div class="meta">Digital & IoT solutions</div><h3>Connect the physical and digital.</h3></div></a></div></section><section class="institution"><div class="institution-copy"><span class="eyebrow">For schools, colleges & businesses</span><h2>Build a better learning lab.</h2><p>From a classroom kit to a complete engineering lab. Share your requirements and we’ll help plan the components, training and support.</p><a class="btn" href="#/bulk">Discuss an institutional requirement</a></div><div class="institution-photo">${image(IMG.lab,'Engineering lab and robotics')}</div><div class="institution-list"><span>STEM & robotics labs</span><span>College project kits</span><span>Bulk component sourcing</span><span>Industrial prototypes</span></div></section></div>`}
function options(arr,value){return [...new Set(arr)].map(x=>`<option value="${esc(x)}" ${x===value?'selected':''}>${esc(x)}</option>`).join('')}
function filteredProjects() {
    return data.projects.filter(project => {
        const componentNames = project.components.map(id => data.products.find(product => product.id === id)?.title || id);
        const keywords = [project.title, project.description, project.category, project.technology, project.branch, ...componentNames].join(' ').toLowerCase();
        return keywords.includes(filter.q.toLowerCase())
            && (filter.category === 'All' || project.category === filter.category)
            && (filter.branch === 'All' || project.branch === filter.branch)
            && (filter.tech === 'All' || project.technology === filter.tech)
            && (filter.difficulty === 'All' || project.difficulty === filter.difficulty)
            && (filter.budget === 'All' || project.budget <= Number(filter.budget));
    });
}

function catalogue() {
    const categories = [...new Set(data.projects.map(project => project.category))];
    const technologies = data.projects.map(project => project.technology);
    return `<div class="container catalogue-layout">
        ${pageHead('Project catalogue','Find your next great project.','Explore ideas for school, engineering and industry. Search by project, technology or component.')}
        <div class="chips">${['All', ...categories].map(category => `<button class="chip ${filter.category === category ? 'selected' : ''}" onclick="setFilter('category','${category}')">${category === 'All' ? 'All projects' : category}</button>`).join('')}</div>
        <div class="toolbar">
            <input id="search" aria-label="Search projects" placeholder="Search projects, ESP32, Arduino, robotics…" value="${esc(filter.q)}" oninput="filter.q=this.value;refreshResults()">
            <select aria-label="Branch" onchange="setFilter('branch',this.value)">${options(['All','CSE','ECE','EEE','Mechanical'],filter.branch).replace('>All<','>All branches<')}</select>
            <select aria-label="Technology" onchange="setFilter('tech',this.value)">${options(['All', ...technologies],filter.tech).replace('>All<','>All technologies<')}</select>
            <select aria-label="Difficulty" onchange="setFilter('difficulty',this.value)">${options(['All','Beginner','Intermediate','Advanced'],filter.difficulty).replace('>All<','>All levels<')}</select>
            <select aria-label="Maximum budget" onchange="setFilter('budget',this.value)"><option value="All">Any budget</option>${[5000,10000,20000,30000].map(n => `<option value="${n}" ${filter.budget == n ? 'selected' : ''}>Up to ${money(n)}</option>`).join('')}</select>
            <button class="btn small outline" onclick="resetFilters();render()">Reset filters</button>
        </div>
        <div id="results-count" class="results-count"></div><div id="catalogue-results" class="grid"></div>
    </div>`;
}

function resetFilters() {
    filter = {q:'',category:'All',branch:'All',tech:'All',difficulty:'All',budget:'All'};
}

function setFilter(key, value) {
    filter[key] = value;
    render();
}

function refreshResults() {
    const items = filteredProjects();
    $('#results-count').textContent = `${items.length} ${items.length === 1 ? 'project' : 'projects'}`;
    $('#catalogue-results').innerHTML = items.length
        ? items.map(projectCard).join('')
        : '<div class="empty"><h2>No matches yet.</h2><p>Try a different search or reset the filters.</p></div>';
}

function specs(obj){return `<div class="specs">${Object.entries(obj).map(([k,v])=>`<div><span>${esc(k)}</span>${esc(v)}</div>`).join('')}</div>`}
function detailPage(id,isProduct){const p=(isProduct?data.products:data.projects).find(x=>x.id===id);if(!p)return notFound();const tabs=isProduct?['Overview','Specifications','Downloads','Reviews']:['Overview','How it works','Components','Gallery','Video','Documents'];return `<div class="container"><div class="page-head"><div class="breadcrumb"><a href="#/">Home</a> / <a href="#/${isProduct?'shop':'projects'}">${isProduct?'Shop':'Projects'}</a> / ${esc(p.title)}</div></div><section class="detail"><div><div class="detail-img ${isProduct?'product-img':''}">${image(p.image,p.title,'',true)}</div><p class="note" style="margin-top:12px">Illustrative image · Sample catalogue item. Final product photographs and specifications will be confirmed before launch.</p></div><div><span class="eyebrow">${esc(p.category)}</span><h1>${esc(p.title)}</h1><p>${esc(p.description)}</p>${isProduct?`${specs(p.specs)}<div class="button-row"><a class="btn blue" href="#/shop">Check price and availability in the shop</a><button class="btn outline" onclick="openEnquiry('Product','${p.id}')">Ask a technical question</button></div>`:`${specs({Technology:p.technology,Branch:p.branch,Difficulty:p.difficulty,Budget:'From '+money(p.budget)})}<div class="button-row"><button class="btn blue" onclick="openEnquiry('Project','${p.id}')">Request this project</button><button class="btn outline" onclick="openEnquiry('WhatsApp','${p.id}')">WhatsApp enquiry</button></div><p class="note">Custom hardware, software and documentation available. Indicative budget; final scope is quoted after review.</p>`}</div></section><div class="tabs" role="tablist">${tabs.map(t=>`<button role="tab" aria-selected="${tab===t}" class="${tab===t?'active':''}" onclick="tab='${t}';render()">${t}</button>`).join('')}</div><div class="tab-content">${detailTab(p,isProduct)}</div><section class="section"><div class="section-header"><h2>${isProduct?'Complete your workbench.':'Explore another possibility.'}</h2></div><div class="grid">${(isProduct?data.products:data.projects).filter(x=>x.id!==p.id).slice(0,3).map(isProduct?productCard:projectCard).join('')}</div></section></div>`}
function detailTab(p,product){if(tab==='Specifications')return `<h2>Technical specifications</h2>${specs(p.specs)}`;if(tab==='How it works')return `<h2>From input to action.</h2><p>${esc(p.how)}</p><div class="flow"><span>Sensor / input</span><span>Controller / processing</span><span>Action / output</span><span>Dashboard / review</span></div><p class="note">Illustrative system flow. Final block diagram will reflect the agreed build.</p>`;if(tab==='Components')return `<h2>Inside the build.</h2><p>Explore compatible sample components.</p><div class="grid">${p.components.map(id=>data.products.find(x=>x.id===id)).filter(Boolean).map(productCard).join('')}</div>`;if(tab==='Gallery')return `<h2>Engineering inspiration</h2><div class="gallery">${image(p.image,p.title)}${image(IMG.lab,'Engineering laboratory')}</div><p class="note">Illustrative photos; actual build gallery will be added by the CLASSS team.</p>`;if(tab==='Video')return `<div class="video-placeholder"><h2>Project demonstration</h2><p style="color:#bed0dc">The final project video will be embedded here from the team's approved channel.</p><button class="btn outline" onclick="downloadDoc('${p.id}')">View sample demo script</button></div>`;if(tab==='Documents'||tab==='Downloads')return `<h2>Project resources</h2><p>Download a sample technical outline for the team review.</p><button class="btn outline" onclick="downloadDoc('${p.id}')">Download sample outline (.txt)</button><p class="note">Demonstration document; manufacturer datasheets and approved PDFs will be supplied for the production catalogue.</p>`;if(tab==='Reviews')return `<h2>Sample customer feedback</h2><div class="review"><b>★★★★★ · Useful for our robotics workshop</b><p>Clear setup guidance and a practical starting point for students.</p><small>Demo reviewer · Illustrative feedback</small></div>`;return `<h2>${product?'Built for your next experiment.':'An idea you can make your own.'}</h2><p>${esc(p.description)}</p>${!product?`<h3>Applications</h3><p>${esc(p.applications)}</p><h3>Customization</h3><p>Discuss controller choices, dimensions, dashboard features, enclosure design and documentation with the team.</p>`:'<p>Confirm compatibility, power requirements and exact variant before ordering. Contact the team for project bundles or larger quantities.</p>'}`}
function downloadDoc(id){const p=[...data.products,...data.projects].find(x=>x.id===id);const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([`CLASSS PROJECTS — DEMO TECHNICAL OUTLINE\n\n${p.title}\n\n${p.description}\n\n${p.how||JSON.stringify(p.specs,null,2)}\n\nThis document contains illustrative content for a team mockup. It is not a manufacturer datasheet or final deliverable.`],{type:'text/plain'}));a.download=id+'-sample.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function openEnquiry(type, id = '') {
    if (type === 'WhatsApp') {
        openWhatsApp(id);
        return;
    }
    const item = [...data.projects, ...data.products].find(entry => entry.id === id);
    const params = new URLSearchParams({ kind: type, context: item?.title || id });
    location.hash = '/enquiry?' + params;
}
function printing() {
    return `<div class="container">${pageHead('3D printing','Your design. Made physical.','Request a quotation for custom printed parts, enclosures and prototypes.')}
        <div class="form-layout"><section class="panel"><h2>Request a print</h2>
        <p>Share the material, colour, quantity and deadline with the team. A final quote follows review of your requirements.</p>
        <a class="btn blue" href="#/enquiry?kind=3D+Printing">Open the quotation form</a></section>
        <aside class="panel"><h2>Estimate printing costs</h2>
        <label>Material<select id="print-material" onchange="printEstimate()">${options(data.materials,'PLA')}</select></label>
        <label>Quantity<input id="print-quantity" type="number" min="1" max="1000" value="1" oninput="printEstimate()"></label>
        <label>Estimated weight per part (g)<input id="print-weight" type="number" min="1" max="10000" value="50" oninput="printEstimate()"></label>
        <div class="notice" id="print-estimate"></div></aside></div></div>`;
}
function printEstimate(){const m=$('#print-material')?.value,q=Number($('#print-quantity')?.value),w=Number($('#print-weight')?.value);if(!$('#print-estimate'))return;const rate={PLA:4,PETG:5,ABS:5,Resin:8}[m]||4;$('#print-estimate').textContent=q>0&&w>0?`Illustrative estimate: ${money(Math.round(150+w*rate*q))}. Uses your entered weight; no file geometry or slicing is analysed. Final quote requires review.`:'Enter a positive quantity and weight to see a sample estimate.'}
function bulk() {
    return `<div class="container">${pageHead('Institutions & bulk orders','One requirement. A complete solution.','For schools, colleges, labs, companies and dealers.')}
        <section class="panel"><h2>Request an institutional quote</h2>
        <p>Share the components, quantities or lab requirements with the CLASSS team.</p>
        <a class="btn blue" href="#/enquiry?kind=Bulk">Open the bulk enquiry form</a></section></div>`;
}
const services=[['project','Project development','Hardware, software and documentation around your academic or industrial requirement.',['School & final-year projects','Custom embedded systems','PCB design & prototyping']],['automate','Industrial & lab solutions','Engineering support for practical automation and learning environments.',['PLC & industrial automation','STEM / ATL lab setup','Prototyping & installation']],['code','Website development','Build a digital presence that supports your business.',['Company & service websites','Ecommerce & portfolios','SEO, maintenance & support']],['app','App development','Connected applications for customers, teams and smart devices.',['Android / iOS applications','Business & admin dashboards','APIs & cloud integrations']],['network','IoT solutions','Bring connected hardware, firmware and cloud software together.',['Sensor monitoring & control','Agriculture & industrial IoT','Custom devices & enclosures']],['print','Design & 3D printing','Move from concept to CAD, enclosure and physical prototype.',['Mechanical CAD & models','Functional printed parts','Materials & finishing']]];
function servicesPage(){return `<div class="container">${pageHead('Services','Engineering, end to end.','One team for your idea, electronics, software, cloud dashboard and physical prototype.')}<div class="grid section">${services.map((s,i)=>`<article class="card service-card"><div class="service-icon">${icon(s[0])}</div><h3>${s[1]}</h3><p>${s[2]}</p><ul>${s[3].map(x=>`<li>${x}</li>`).join('')}</ul><button class="btn small outline" onclick="openEnquiry('Service','${s[1]}')">Discuss your requirement</button></article>`).join('')}</div><div class="service-banner"><span class="eyebrow">Digital & IoT solutions</span><h2>Connect every part of your idea.</h2><div class="flow">${['Website / app','Electronics & firmware','Cloud & dashboard','3D-printed enclosure','Installation & support'].map(x=>`<span>${x}</span>`).join('')}</div></div></div>`}
function future(){return `<div class="container">${pageHead('Future Tech','Explore what’s possible next.','Robotics, drones, edge AI and immersive technology. Start with a discussion about your application.')}<div class="grid section">${[['Robotics & AI hardware',IMG.robot,'Robotic arms, machine vision and intelligent prototypes.'],['Drones & smart devices',IMG.drone,'Aerial robotics, connected systems and sensing.'],['Edge AI & connected hardware',IMG.esp32,'Local processing, low-latency monitoring and sensor dashboards.']].map(x=>`<article class="card"><div class="card-media">${image(x[1],x[0])}</div><div class="card-body"><div class="meta">Application-led engineering</div><h3>${x[0]}</h3><p>${x[2]}</p><button class="btn small outline" onclick="openEnquiry('Future Tech','${x[0]}')">Explore a solution</button></div></article>`).join('')}</div><div class="service-banner"><h2>VR / AR-MR & wearables</h2><p>Discuss training experiences, interactive visualisation and wearable prototypes. These are enquiry-led services in the demo.</p><button class="btn blue" onclick="openEnquiry('Future Tech','VR / AR-MR & wearables')">Discuss an application</button></div><div class="panel" style="margin-bottom:50px"><span class="eyebrow">Project discovery preview</span><h2>Describe your idea.</h2><p>Try “ESP32” or “robotics”. This demo uses keyword matching; AI-assisted search is a future integration.</p><form class="toolbar" onsubmit="event.preventDefault();resetFilters();filter.q=this.idea.value;route='/projects';location.hash='/projects';render()"><input name="idea" aria-label="Describe your project idea" placeholder="I want to explore robotics"><button class="btn blue">Find projects</button></form></div></div>`}
function registerPage() {
    return `<div class="container">
        ${pageHead('Register', 'Create a customer account',
            'Sign up to view your orders and manage enquiries in My Account.')}
        <section class="panel" style="max-width: 640px; margin-bottom: 48px">
            <p>Complete registration on the CLASSS Projects account page.</p>
            <p id="registration-status" class="notice" role="status">Checking registration availability…</p>
            <div class="button-row">
                <span id="registration-action"></span>
                <a class="btn outline" href="#/login">Already have an account? Sign in</a>
            </div>
        </section>
    </div>`;
}

async function loadRegistrationLink() {
    const status = $('#registration-status');
    const action = $('#registration-action');
    if (!CLASSS_WORDPRESS_URL.trim()) {
        status.textContent = 'Customer registration is unavailable until the WordPress site is connected.';
        return;
    }

    try {
        const { account } = await getWordPressLinks();
        if (!account) throw new Error('WordPress account page is unavailable.');
        const destination = new URL(account);
        destination.hash = 'reg_email';
        const link = document.createElement('a');
        link.className = 'btn blue';
        link.href = destination.href;
        link.textContent = 'Continue to registration';
        action.replaceWith(link);
        status.remove();
    } catch {
        status.textContent = 'Customer registration is temporarily unavailable. Try again later.';
    }
}

function policies() {
    return `<div class="container">${pageHead('Catalogue information','CLASSS Projects','Images, build specifications and project budgets are illustrative.')}
       <div class="panel"><h2>Image credits</h2><div id="credits-list"></div></div></div>`;
}
function notFound(){return `<div class="container empty" style="margin:50px auto"><h1>That page is not here.</h1><a href="#/" class="btn blue">Return home</a></div>`}
function render(){const next=location.hash.slice(1)||'/';if(next!==route){tab='Overview';if(next.split('/')[1]!==route.split('/')[1])resetFilters()}route=next;document.querySelector('header nav').classList.remove('open');document.querySelectorAll('header nav a,.mobile-dock a').forEach(a=>a.classList.toggle('active',a.hash.slice(1)===route.split('/').slice(0,2).join('/')));const destination = backendRoute(route);
if (destination) {
    openBackend(destination);
    return;
}
let html;if(route==='/')html=home();else if(route==='/projects')html=catalogue();else if(route.startsWith('/project/'))html=detailPage(route.split('/')[2],false);else if(route.startsWith('/product/'))html=detailPage(route.split('/')[2],true);else if(route==='/printing')html=printing();else if(route==='/bulk')html=bulk();else if(route==='/services')html=servicesPage();else if(route==='/future')html=future();else if(route==='/register')html=registerPage();else if(route==='/policies')html=policies();else html=notFound();$('#app').innerHTML=html;$('#app').className=route==='/'?'homepage':'';if(route==='/projects')refreshResults();if(route==='/printing')printEstimate();if(route==='/register')loadRegistrationLink();if(route==='/policies')fetch('assets/image-credits.json').then(r=>r.json()).then(list=>{if($('#credits-list'))$('#credits-list').innerHTML=list.map(x=>`<p><a class="text-link" href="${esc(x.source)}" target="_blank" rel="noopener">${esc(x.name)}</a> — ${esc(x.credit)} · <a href="${esc(x.licenseUrl)}" target="_blank" rel="noopener">${esc(x.license)}</a></p>`).join('')}).catch(()=>{if($('#credits-list'))$('#credits-list').textContent='Image credits are included in the project files.'});document.title=(route==='/'?'CLASSS Projects | Build something that matters':route.split('/')[1].replace(/^./,c=>c.toUpperCase())+' | CLASSS Projects — Demo')}
window.addEventListener('hashchange',()=>{render();window.scrollTo({top:0,behavior:'instant'})});render();
let deferredInstall;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;$('#install-button').hidden=false});$('#install-button').addEventListener('click',async()=>{if(deferredInstall){await deferredInstall.prompt();deferredInstall=null;$('#install-button').hidden=true}});if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
if (document.modelContext?.registerTool) {
    try {
        document.modelContext.registerTool({
            name: 'search_catalogue',
            description: 'Search the CLASSS project catalogue.',
            inputSchema: {type: 'object', properties: {query: {type: 'string'}}, required: ['query']},
            execute: ({query}) => {
                location.hash = '/projects';
                render();
                const search = $('#search');
                search.value = query;
                search.dispatchEvent(new Event('input'));
                return {content: [{type: 'text', text: $('#results-count').textContent}]};
            }
        });
    } catch {}
}

function whatsappContext(context){
 const p=[...data.projects,...data.products].find(x=>x.id===context||x.id===route.split('/')[2]);
 if(p)return 'Hi CLASSS Projects, I am interested in '+p.title+'. Please share details and availability.';
 if(route==='/printing')return 'Hi CLASSS Projects, I would like a quotation for a custom 3D-printed part.';
 if(route==='/bulk')return 'Hi CLASSS Projects, I would like to discuss an institutional or bulk order.';
 return 'Hi CLASSS Projects, I would like to discuss a project, components or a custom build.';
}
function whatsappLink(number,message){const n=String(number||'').replace(/[+ ()-]/g,'');if(!/^\d{10,15}$/.test(n))return '';return 'https://wa.me/'+n+'?text='+encodeURIComponent(message);}
function updateWhatsAppLink(){const link=whatsappLink(CONTACT_CONFIG.whatsappNumber,$('#wa-message').value);const a=$('#wa-business-link');a.href=link||'#';a.hidden=!link;$('#wa-unconfigured').hidden=!!link;$('#wa-copy').hidden=!!link;}
function openWhatsApp(context=''){$('#wa-message').value=whatsappContext(context);updateWhatsAppLink();$('#wa-panel').hidden=false;$('#wa-trigger').setAttribute('aria-expanded','true');$('#wa-message').focus?.();}
function closeWhatsApp(){$('#wa-panel').hidden=true;$('#wa-trigger').setAttribute('aria-expanded','false');$('#wa-trigger').focus?.();}
async function copyWhatsAppMessage(){try{await navigator.clipboard.writeText($('#wa-message').value);toast('Message copied. Your business WhatsApp number is still awaiting setup.');}catch{$('#wa-message').select?.();toast('Select and copy the prepared message.');}}
window.addEventListener('keydown',e=>{if(e.key==='Escape')closeWhatsApp()});
