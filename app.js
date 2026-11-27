(() => {
  "use strict";

  const trips = [
    {id:"seulawah-dara",name:"Seulawah Dara",category:"Gunung",location:"Aceh Besar",duration:"1 hari",price:150000,description:"Menikmati jalur hijau, udara pegunungan, dan panorama alam Seulawah.",image:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80"},
    {id:"pulau-tuan",name:"Pulau Tuan",category:"Pantai & Pulau",location:"Aceh Besar",duration:"1 hari",price:175000,description:"Waktunya menikmati laut jernih, suasana pulau, dan kebersamaan.",image:"https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80"},
    {id:"air-terjun-seulawah",name:"Air Terjun Seulawah Dara",category:"Air Terjun",location:"Aceh Besar",duration:"1 hari",price:125000,description:"Temukan kesegaran air terjun di tengah lanskap hijau pegunungan.",image:"https://images.unsplash.com/photo-1432405692612-4f9f5b3b9f18?auto=format&fit=crop&w=900&q=80"},
    {id:"ceraceu-embon",name:"Ceraceu Embon",category:"Camping",location:"Aceh Jaya",duration:"2 hari 1 malam",price:250000,description:"Bermalam dekat alam, menikmati suasana tenang dan pagi yang segar.",image:"https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=900&q=80"},
    {id:"lhok-keutapang",name:"Lhok Keutapang",category:"Pantai & Pulau",location:"Aceh Besar",duration:"1 hari",price:135000,description:"Jelajahi perpaduan tebing, ilalang, dan garis pantai yang memikat.",image:"https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=900&q=80"},
    {id:"tui-jeungkit",name:"Tui Jeungkit",category:"Gunung",location:"Indrapuri",duration:"1 hari",price:100000,description:"Perjalanan santai menyusuri formasi batu alam dan lanskap unik.",image:"https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=900&q=80"}
  ];

  const $ = (id) => document.getElementById(id);
  const money = (value) => new Intl.NumberFormat("id-ID", {style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value);
  const safeText = (node, value) => { node.textContent = String(value); };
  const state = {category:"Semua",query:"",cart:loadCart(),toastTimer:null};

  function loadCart() {
    try {
      const parsed = JSON.parse(localStorage.getItem("atjeh-rimba-cart") || "[]");
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(item => item && typeof item.id === "string" && trips.some(trip => trip.id === item.id))
        .map(item => ({id:item.id,qty:Math.min(20,Math.max(1,Number.parseInt(item.qty,10)||1))}));
    } catch { return []; }
  }
  function saveCart() {
    try { localStorage.setItem("atjeh-rimba-cart",JSON.stringify(state.cart)); }
    catch { showToast("Penyimpanan perangkat tidak tersedia. Rencana hanya tersimpan sementara."); }
  }
  function showToast(message) {
    const toast=$("toast"); safeText(toast,message); toast.classList.add("show");
    window.clearTimeout(state.toastTimer);
    state.toastTimer=window.setTimeout(()=>toast.classList.remove("show"),2600);
  }
  function make(tag,className,text) {
    const node=document.createElement(tag);
    if(className) node.className=className;
    if(text!==undefined) safeText(node,text);
    return node;
  }
  function renderTrips() {
    const grid=$("tripGrid"); grid.replaceChildren();
    const query=state.query.trim().toLocaleLowerCase("id-ID");
    const visible=trips.filter(trip=>(state.category==="Semua"||trip.category===state.category)&&[trip.name,trip.category,trip.location].some(value=>value.toLocaleLowerCase("id-ID").includes(query)));
    safeText($("resultCount"),`${visible.length} destinasi tersedia`);
    $("emptyState").hidden=visible.length!==0;
    visible.forEach((trip,index)=>{
      const card=make("article","trip-card");
      const image=make("div","trip-image"),photo=make("img"); photo.src=trip.image; photo.alt=`Pemandangan ${trip.name}`; photo.loading="lazy"; photo.decoding="async"; image.append(photo);
      const category=make("span","trip-category",trip.category); image.append(category,make("span","trip-number",String(index+1).padStart(2,"0")));
      const body=make("div","trip-body"),meta=make("div","trip-meta");
      meta.append(make("span","",`⌖ ${trip.location}`),make("span","",`◷ ${trip.duration}`));
      const title=make("h3","",trip.name),description=make("p","",trip.description),bottom=make("div","trip-bottom"),price=make("div","trip-price");
      price.append(make("span","","Mulai dari"),make("strong","",money(trip.price)));
      const add=make("button","add-button","+"); add.type="button"; add.setAttribute("aria-label",`Tambahkan ${trip.name} ke rencana`); add.addEventListener("click",()=>addToCart(trip.id));
      bottom.append(price,add); body.append(meta,title,description,bottom); card.append(image,body); grid.append(card);
    });
  }
  function addToCart(id) {
    const item=state.cart.find(entry=>entry.id===id);
    if(item) item.qty=Math.min(20,item.qty+1); else state.cart.push({id,qty:1});
    saveCart(); renderCart(); showToast("Trip ditambahkan ke rencana.");
  }
  function removeFromCart(id) {
    state.cart=state.cart.filter(item=>item.id!==id); saveCart(); renderCart();
  }
  function renderCart() {
    const container=$("cartItems"); container.replaceChildren();
    const count=state.cart.reduce((sum,item)=>sum+item.qty,0);
    safeText($("cartCount"),count); safeText($("cartTotal"),`${count} trip`);
    if(!state.cart.length){container.append(make("p","cart-empty","Belum ada trip. Pilih destinasi yang ingin kamu jelajahi."));return;}
    state.cart.forEach(item=>{
      const trip=trips.find(entry=>entry.id===item.id); if(!trip)return;
      const row=make("div","cart-row"),thumb=make("div","cart-thumb"),photo=make("img"); photo.src=trip.image; photo.alt=""; photo.loading="lazy"; thumb.append(photo);
      const info=make("div","cart-info"); info.append(make("strong","",trip.name),make("small","",`${item.qty} pilihan · ${money(trip.price)} / orang`));
      const remove=make("button","remove-item","Hapus"); remove.type="button"; remove.setAttribute("aria-label",`Hapus ${trip.name}`); remove.addEventListener("click",()=>removeFromCart(item.id));
      row.append(thumb,info,remove); container.append(row);
    });
  }
  function openCart() {
    $("cartDrawer").classList.add("open"); $("cartDrawer").setAttribute("aria-hidden","false");
    $("drawerBackdrop").hidden=false; document.body.classList.add("drawer-open"); $("closeCart").focus();
  }
  function closeCart() {
    $("cartDrawer").classList.remove("open"); $("cartDrawer").setAttribute("aria-hidden","true");
    $("drawerBackdrop").hidden=true; document.body.classList.remove("drawer-open"); $("openCart").focus();
  }
  function beginCheckout() {
    if(!state.cart.length){showToast("Pilih minimal satu trip terlebih dahulu.");return;}
    const saved=localStorage.getItem("atjeh-rimba-wa")||"";
    $("waNumber").value=/^[0-9]{10,15}$/.test(saved)?saved:"";
    $("waError").textContent="";
    closeCart();
    if(typeof $("waDialog").showModal==="function") $("waDialog").showModal();
    else showToast("Browser belum mendukung dialog. Silakan gunakan browser terbaru.");
  }
  function checkout(event) {
    event.preventDefault();
    const number=$("waNumber").value.replace(/\D/g,"");
    if(!/^[0-9]{10,15}$/.test(number)){safeText($("waError"),"Masukkan nomor WhatsApp 10–15 digit, termasuk kode negara.");return;}
    try{localStorage.setItem("atjeh-rimba-wa",number);}catch{}
    const lines=state.cart.map(item=>{
      const trip=trips.find(entry=>entry.id===item.id);
      return trip?`• ${trip.name} (${item.qty} orang)`:null;
    }).filter(Boolean);
    const message=["Halo Atjeh Rimba! Saya ingin mendaftar trip dengan detail berikut:","",...lines,"","Mohon informasi jadwal, ketersediaan, titik kumpul, dan konfirmasi harga. Terima kasih."].join("\n");
    const url=`https://wa.me/${number}?text=${encodeURIComponent(message)}`;
    const opened=window.open(url,"_blank","noopener,noreferrer");
    if(!opened){$("waDialog").close();showToast("Popup diblokir. Izinkan popup untuk membuka WhatsApp.");return;}
    $("waDialog").close(); showToast("WhatsApp dibuka. Silakan kirim pesan pendaftaran.");
  }
  function init() {
    $("year").textContent=String(new Date().getFullYear());
    renderTrips(); renderCart();
    $("categoryFilters").addEventListener("click",event=>{
      const button=event.target.closest("button[data-category]"); if(!button)return;
      state.category=button.dataset.category;
      $("categoryFilters").querySelectorAll(".filter").forEach(item=>item.classList.toggle("active",item===button));
      renderTrips();
    });
    $("searchInput").addEventListener("input",event=>{state.query=event.target.value.slice(0,60);renderTrips();});
    $("openCart").addEventListener("click",openCart); $("closeCart").addEventListener("click",closeCart);
    $("drawerBackdrop").addEventListener("click",closeCart);
    $("checkoutButton").addEventListener("click",beginCheckout);
    $("clearCart").addEventListener("click",()=>{state.cart=[];saveCart();renderCart();showToast("Rencana perjalanan dikosongkan.");});
    $("waForm").addEventListener("submit",checkout);
    $("menuToggle").addEventListener("click",()=>{
      const open=$("mainNav").classList.toggle("open");
      $("menuToggle").setAttribute("aria-expanded",String(open));
    });
    $("mainNav").addEventListener("click",event=>{
      if(event.target.closest("a")){$("mainNav").classList.remove("open");$("menuToggle").setAttribute("aria-expanded","false");}
    });
    document.addEventListener("keydown",event=>{
      if(event.key==="Escape"&&$("cartDrawer").classList.contains("open"))closeCart();
      if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){event.preventDefault();$("searchInput").focus();}
    });
  }
  init();
})();
