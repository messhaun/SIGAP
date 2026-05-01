/* ============================================
   AMM SIGAP - Shared App Logic
   ============================================ */
const App = {
  init(activePage){
    DB.init();
    const user = DB.requireAuth();
    if(!user) return;
    this.renderShell(activePage, user);
    this.bindGlobals();
  },

  renderShell(activePage, user){
    const shell = document.getElementById('shell');
    if(!shell) return;
    const isGL = user.role === 'Group Leader' || user.username === 'gl';
    const sidebarHTML = `
      <aside class="sidebar">
        <div class="brand-side brand-sigap">
          <img src="${window.SIGAP_LOGO_DATA || 'assets/img/sigap-logo.png'}" alt="AMM SIGAP" class="sigap-logo-img" 
            onerror="this.style.display='none';this.parentNode.innerHTML='<div style=\\'color:white;text-align:center;padding:8px;\\'><div style=\\'font-size:20px;font-weight:900;color:#dc2626;\\'>AMM</div><div style=\\'font-size:24px;font-weight:900;letter-spacing:2px;\\'>SIGAP</div><div style=\\'font-size:9px;opacity:.7;letter-spacing:1px;\\'>SISTEM INFORMASI</div></div>';" />
        </div>
        <nav class="menu">
          <a href="dashboard.html" class="${activePage==='dashboard'?'active':''}"><span class="ico">🏠</span> Dashboard</a>
          <a href="fleet-setting.html" class="${activePage==='fleet'?'active':''}"><span class="ico">🚚</span> Fleet Setting</a>
          <a href="daily-manpower.html" class="${activePage==='daily'?'active':''}"><span class="ico">📋</span> Daily Manpower</a>
          <a href="group-leader.html" class="${activePage==='gl'?'active':''}"><span class="ico">👥</span> Group Leader</a>
          <a href="operator.html" class="${activePage==='operator'?'active':''}"><span class="ico">👤</span> Operator</a>
          <a href="unit.html" class="${activePage==='unit'?'active':''}"><span class="ico">🚜</span> Unit / Equipment</a>
          <a href="lokasi.html" class="${activePage==='lokasi'?'active':''}"><span class="ico">📍</span> Lokasi / PIT</a>
          <a href="laporan.html" class="${activePage==='laporan'?'active':''}"><span class="ico">📄</span> Laporan</a>
          <a href="pengaturan.html" class="${activePage==='pengaturan'?'active':''}"><span class="ico">⚙️</span> Pengaturan</a>
          <a href="user-management.html" class="${activePage==='user'?'active':''}"><span class="ico">👥</span> User Management</a>
        </nav>
        <div class="copyright">© 2026 PT Antareja Mahada Makmur<br>All rights reserved.</div>
      </aside>
    `;
    // Insert sidebar BEFORE existing content (don't overwrite!)
    shell.insertAdjacentHTML('afterbegin', sidebarHTML);

    const topbar = document.getElementById('topbar');
    if(topbar){
      topbar.classList.add('topbar');
      const shift = this.getCurrentShift();
      topbar.innerHTML = `
        <div class="left">
          <h1 id="pageTitle">${topbar.dataset.title || ''}</h1>
          <div class="sub">${topbar.dataset.sub || ''}</div>
        </div>
        <div class="right">
          <div class="date-shift">
            <div class="date-box">
              <span>📅</span>
              <div>
                <label>Tanggal · <span id="liveTime">${this.currentTime()}</span></label>
                <div class="v" id="liveDate">${this.todayFormatted()}</div>
              </div>
            </div>
            <div class="shift-box">
              <span id="liveShiftIcon">${shift.icon}</span>
              <div><label>Shift Berjalan</label><div class="v" id="liveShift">${shift.name}</div></div>
            </div>
          </div>
          <div class="bell" onclick="App.showActivities()">🔔<span class="badge" id="notifBadge">${App.unreadCount()}</span></div>
          <div class="user-chip" onclick="App.userMenu()">
            <div class="avatar" style="background:linear-gradient(135deg,#dc2626,#7f1d1d);color:#fff;">${(user.nama||'U').charAt(0)}</div>
            <div>
              <div class="name">${user.nama}</div>
              <div class="role">${user.dept || user.role}</div>
            </div>
          </div>
        </div>
      `;
      // Start live clock
      this.startLiveClock();
    }
  },

  todayFormatted(){
    const d = new Date();
    return d.toLocaleDateString('id-ID',{day:'2-digit',month:'2-digit',year:'numeric'});
  },

  todayLong(){
    const d = new Date();
    return d.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  },

  todayISO(){
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth()+1).padStart(2,'0');
    const dd = String(d.getDate()).padStart(2,'0');
    return `${yyyy}-${mm}-${dd}`;
  },

  currentTime(){
    const d = new Date();
    return d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
  },

  // Shift otomatis: 07:00-19:00 = Day Shift, 19:00-07:00 = Night Shift
  getCurrentShift(){
    const hour = new Date().getHours();
    if(hour >= 7 && hour < 19){
      return {name:'Day Shift', icon:'☀️', start:'07:00', end:'19:00', isDay:true};
    } else {
      return {name:'Night Shift', icon:'🌙', start:'19:00', end:'07:00', isDay:false};
    }
  },

  getNextShift(){
    const cur = this.getCurrentShift();
    if(cur.isDay){
      return {name:'Night Shift', icon:'🌙', start:'19:00', end:'07:00', isDay:false};
    } else {
      return {name:'Day Shift', icon:'☀️', start:'07:00', end:'19:00', isDay:true};
    }
  },

  // Update tanggal & shift di topbar setiap menit
  startLiveClock(){
    if(this._clockInterval) clearInterval(this._clockInterval);
    const updateClock = ()=>{
      const dateEl = document.getElementById('liveDate');
      const shiftEl = document.getElementById('liveShift');
      const shiftIconEl = document.getElementById('liveShiftIcon');
      const timeEl = document.getElementById('liveTime');
      if(dateEl) dateEl.textContent = this.todayFormatted();
      if(timeEl) timeEl.textContent = this.currentTime();
      if(shiftEl) {
        const shift = this.getCurrentShift();
        shiftEl.textContent = shift.name;
        if(shiftIconEl) shiftIconEl.textContent = shift.icon;
      }
    };
    updateClock();
    // Update setiap 30 detik
    this._clockInterval = setInterval(updateClock, 30000);
  },

  bindGlobals(){
    // close modal on backdrop click
    document.body.addEventListener('click', e=>{
      if(e.target.classList.contains('modal-back')){
        e.target.classList.remove('show');
      }
    });
    // Enable horizontal scroll with mouse wheel + drag-to-scroll on dm-grid & gl-grid
    setTimeout(()=> {
      document.querySelectorAll('.dm-grid, .gl-grid').forEach(el=>{
        if(el.dataset.scrollBound) return;
        el.dataset.scrollBound = '1';
        // Mouse wheel → horizontal
        el.addEventListener('wheel', e=>{
          if(e.deltaY === 0) return;
          // Only convert if scrollable horizontally
          if(el.scrollWidth > el.clientWidth){
            e.preventDefault();
            el.scrollLeft += e.deltaY;
          }
        }, {passive:false});
        // Click & drag to scroll (Shift+drag or middle-click area)
        let isDown=false, startX=0, scrollStart=0;
        el.addEventListener('mousedown', e=>{
          // Only on empty area (not on cards/buttons/inputs)
          const tag = e.target.tagName;
          if(['BUTTON','INPUT','SELECT','TEXTAREA','A'].includes(tag)) return;
          if(e.target.closest('button, input, select, textarea, a, [draggable="true"], .op-card, .gl-card')) return;
          isDown=true;
          el.style.cursor='grabbing';
          startX = e.pageX - el.offsetLeft;
          scrollStart = el.scrollLeft;
        });
        el.addEventListener('mouseleave', ()=>{ isDown=false; el.style.cursor=''; });
        el.addEventListener('mouseup', ()=>{ isDown=false; el.style.cursor=''; });
        el.addEventListener('mousemove', e=>{
          if(!isDown) return;
          e.preventDefault();
          const x = e.pageX - el.offsetLeft;
          el.scrollLeft = scrollStart - (x - startX);
        });
      });
    }, 200);
  },

  toast(msg, type='success'){
    const t = document.createElement('div');
    t.className = 'toast '+type;
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(()=>t.remove(), 2500);
  },

  confirm(msg, cb){
    if(window.confirm(msg)) cb();
  },

  unreadCount(){
    const data = DB.load();
    return (data.activities||[]).filter(a=> !a.read).length;
  },

  updateBadge(){
    const badge = document.getElementById('notifBadge');
    if(!badge) return;
    const count = this.unreadCount();
    if(count === 0){
      badge.style.display = 'none';
    } else {
      badge.style.display = '';
      badge.textContent = count > 99 ? '99+' : count;
    }
  },

  markAllRead(){
    const data = DB.load();
    (data.activities||[]).forEach(a=> a.read = true);
    DB.save(data);
    this.updateBadge();
    this.refreshActivitiesModal();
    this.toast('Semua notifikasi ditandai sudah dibaca','success');
  },

  markOneRead(idx){
    const data = DB.load();
    if(data.activities && data.activities[idx]){
      data.activities[idx].read = true;
      DB.save(data);
      this.updateBadge();
      this.refreshActivitiesModal();
    }
  },

  clearAllActivities(){
    if(!window.confirm('Hapus SEMUA notifikasi? Tindakan ini tidak dapat dibatalkan.')) return;
    const data = DB.load();
    data.activities = [];
    DB.save(data);
    this.updateBadge();
    Modal.close();
    this.toast('Semua notifikasi telah dihapus','success');
  },

  refreshActivitiesModal(){
    const modal = document.getElementById('appModal');
    if(modal && modal.classList.contains('show') && document.getElementById('mTitle')?.textContent.includes('Aktivitas')){
      this.showActivities();
    }
  },

  showActivities(){
    const data = DB.load();
    const acts = data.activities || [];
    const unread = acts.filter(a=> !a.read).length;

    let html = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid #f3f4f6;">
        <div style="font-size:13px;color:#6b7280;">
          <strong style="color:#1f2937;">${acts.length}</strong> total aktivitas
          ${unread > 0 ? `· <span style="color:#dc2626;font-weight:600;">${unread} belum dibaca</span>` : '· <span style="color:#16a34a;">Semua sudah dibaca ✓</span>'}
        </div>
        <div style="display:flex;gap:6px;">
          ${unread > 0 ? `<button onclick="App.markAllRead()" style="background:#dc2626;color:white;border:none;padding:6px 12px;border-radius:6px;font-size:12px;cursor:pointer;font-weight:600;">✓ Tandai Sudah Dibaca</button>` : ''}
          ${acts.length > 0 ? `<button onclick="App.clearAllActivities()" style="background:transparent;color:#9ca3af;border:1px solid #e5e7eb;padding:6px 10px;border-radius:6px;font-size:12px;cursor:pointer;" title="Hapus semua">🗑️</button>` : ''}
        </div>
      </div>
    `;

    if(acts.length === 0){
      html += '<div style="text-align:center;padding:40px;color:#9ca3af;">📭<br><br>Tidak ada aktivitas</div>';
    } else {
      html += '<div style="max-height:400px;overflow-y:auto;">';
      acts.forEach((a, idx)=>{
        const isUnread = !a.read;
        html += `
          <div style="padding:12px;border-bottom:1px solid #f3f4f6;display:flex;gap:10px;background:${isUnread?'#fef2f2':'transparent'};border-radius:6px;margin-bottom:4px;${isUnread?'border-left:3px solid #dc2626;':''}">
            <div style="width:32px;height:32px;border-radius:8px;background:${isUnread?'#fee2e2':'#f3f4f6'};color:${isUnread?'#dc2626':'#9ca3af'};display:flex;align-items:center;justify-content:center;flex-shrink:0;">🔔</div>
            <div style="flex:1;">
              <div style="font-size:13px;line-height:1.4;font-weight:${isUnread?'600':'400'};color:${isUnread?'#1f2937':'#6b7280'};">${a.teks}</div>
              <div style="font-size:11px;color:#9ca3af;margin-top:4px;">Oleh ${a.oleh} • ${a.waktu}</div>
            </div>
            ${isUnread ? `<button onclick="App.markOneRead(${idx})" style="background:transparent;border:1px solid #fecaca;color:#dc2626;padding:4px 8px;border-radius:4px;font-size:10px;cursor:pointer;flex-shrink:0;align-self:start;font-weight:600;" title="Tandai sebagai sudah dibaca">✓</button>` : '<span style="color:#16a34a;font-size:14px;flex-shrink:0;align-self:start;">✓</span>'}
          </div>
        `;
      });
      html += '</div>';
    }

    Modal.show('🔔 Aktivitas Terbaru', html, `<button class="btn btn-outline" onclick="Modal.close()">Tutup</button>`);
  },

  userMenu(){
    const user = DB.currentUser();
    Modal.show('Profil Pengguna', `
      <div style="text-align:center;padding:20px 0;">
        <div class="avatar" style="width:80px;height:80px;margin:0 auto 12px;font-size:32px;background:linear-gradient(135deg,#dc2626,#7f1d1d);color:#fff;">${(user.nama||'U').charAt(0)}</div>
        <h3 style="margin-bottom:4px;">${user.nama}</h3>
        <div style="color:#6b7280;font-size:13px;">${user.email}</div>
        <div style="margin-top:8px;"><span class="tag tag-purple">${user.role}</span> <span class="tag tag-green">${user.akses}</span></div>
      </div>
    `, `<button class="btn btn-outline" onclick="Modal.close()">Tutup</button>
        <button class="btn btn-danger" onclick="DB.logout()">🚪 Logout</button>`);
  }
};

/* ============================================
   Modal helper
   ============================================ */
const Modal = {
  show(title, content, actions){
    let m = document.getElementById('appModal');
    if(!m){
      m = document.createElement('div');
      m.id='appModal';
      m.className='modal-back';
      m.innerHTML = `<div class="modal"><h3 id="mTitle"></h3><div id="mContent"></div><div class="modal-actions" id="mActions"></div></div>`;
      document.body.appendChild(m);
    }
    document.getElementById('mTitle').innerHTML = `${title} <span class="x" onclick="Modal.close()">×</span>`;
    document.getElementById('mContent').innerHTML = content;
    document.getElementById('mActions').innerHTML = actions || `<button class="btn btn-outline" onclick="Modal.close()">Tutup</button>`;
    m.classList.add('show');
  },
  close(){ const m=document.getElementById('appModal'); if(m) m.classList.remove('show'); }
};

/* ============================================
   Filters/utilities
   ============================================ */
function unitTagClass(unit){
  const map = {
    'DT':'tag-red','DT (Dump Truck)':'tag-red','Dump Truck':'tag-red',
    'PC2000':'tag-blue','PC1250':'tag-purple',
    'Dozer':'tag-pink','SRT':'tag-green',
    'Wheel Loader':'tag-blue','WL (Wheel Loader)':'tag-blue',
    'Grader':'tag-teal','Excavator':'tag-blue','Lainnya':'tag-gray'
  };
  return map[unit] || 'tag-gray';
}
function unitLabel(unit){
  const map = {'DT':'DT (Dump Truck)','Wheel Loader':'WL (Wheel Loader)','SRT':'SANY SRT'};
  return map[unit]||unit;
}
