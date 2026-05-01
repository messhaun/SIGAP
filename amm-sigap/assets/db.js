/* ==============================================
   AMM SIGAP - Database Layer (localStorage)
   ============================================== */
const DB = {
  KEY: 'amm_sigap_v1',

  init(){
    if(localStorage.getItem(this.KEY)) return;
    const seed = {
      users: [
        {id:1, nama:'Rizky Pratama', email:'admin@amm.co.id', username:'admin', password:'admin123', role:'Admin', akses:'Access', noHp:'+62 812-0000-0001', avatar:'A', dept:'Dept. Produksi', jabatan:'Admin Produksi'},
        {id:2, nama:'GL Manpower', email:'gl@amm.co.id', username:'gl', password:'gl123', role:'Group Leader', akses:'Access', noHp:'+62 812-0000-0002', avatar:'G', dept:'Group Leader', jabatan:'GL Manpower'},
        {id:3, nama:'Budi Santoso', email:'budi.santoso@amm.co.id', username:'budi', password:'budi123', role:'Group Leader', akses:'Access', noHp:'+62 812-0000-0003', avatar:'B', dept:'Group Leader', jabatan:'GL'},
        {id:4, nama:'Andi Wijaya', email:'andi.wijaya@amm.co.id', username:'andi', password:'andi123', role:'Group Leader', akses:'Access', noHp:'+62 812-0000-0004', avatar:'A', dept:'Group Leader', jabatan:'GL'},
        {id:5, nama:'Dewi Lestari', email:'dewi.lestari@amm.co.id', username:'dewi', password:'dewi123', role:'Supervisor', akses:'View Only', noHp:'+62 812-0000-0005', avatar:'D', dept:'Supervisor', jabatan:'SPV'},
        {id:6, nama:'Agus Setiawan', email:'agus.setiawan@amm.co.id', username:'agus', password:'agus123', role:'Operator', akses:'Access', noHp:'+62 812-0000-0006', avatar:'A', dept:'Operator', jabatan:'Op'},
        {id:7, nama:'Sari Wulandari', email:'sari.wulandari@amm.co.id', username:'sari', password:'sari123', role:'Admin', akses:'Access', noHp:'+62 812-0000-0007', avatar:'S', dept:'Admin', jabatan:'Admin'},
        {id:8, nama:'Fajar Nugroho', email:'fajar.nugroho@amm.co.id', username:'fajar', password:'fajar123', role:'Group Leader', akses:'View Only', noHp:'+62 812-0000-0008', avatar:'F', dept:'Group Leader', jabatan:'GL'},
        {id:9, nama:'Yusuf Hidayat', email:'yusuf.hidayat@amm.co.id', username:'yusuf', password:'yusuf123', role:'Operator', akses:'View Only', noHp:'+62 812-0000-0009', avatar:'Y', dept:'Operator', jabatan:'Op'},
        {id:10, nama:'Linda Permata', email:'linda.permata@amm.co.id', username:'linda', password:'linda123', role:'Supervisor', akses:'Access', noHp:'+62 812-0000-0010', avatar:'L', dept:'Supervisor', jabatan:'SPV'},
        {id:11, nama:'Doni Saputra', email:'doni.saputra@amm.co.id', username:'doni', password:'doni123', role:'Operator', akses:'Access', noHp:'+62 812-0000-0011', avatar:'D', dept:'Operator', jabatan:'Op'}
      ],
      operators: [
        {id:1, nama:'Sardi Saputra', jabatan:'Operator', noHp:'+62 812-3830-20206', units:['DT','PC2000'], keterangan:'-'},
        {id:2, nama:'Riansyah', jabatan:'Operator', noHp:'+62 882-8720-0566', units:['DT'], keterangan:'-'},
        {id:3, nama:'Angga Marantika', jabatan:'Operator', noHp:'+62 882-8772-6565', units:['PC2000','PC1250'], keterangan:'Skill up PC1250'},
        {id:4, nama:'Alfindikianto', jabatan:'Operator', noHp:'+62 825-8125-6860', units:['DT','SRT'], keterangan:'-'},
        {id:5, nama:'Muhamad Libra', jabatan:'Operator', noHp:'+62 853-6722-1686', units:['DT'], keterangan:'-'},
        {id:6, nama:'Juhirman', jabatan:'Operator', noHp:'+62 823-7472-0812', units:['DT'], keterangan:'-'},
        {id:7, nama:'Priyo Irwanto', jabatan:'Operator', noHp:'+62 821-7820-3021', units:['PC1250','PC2000','Dozer'], keterangan:'Bisa lebih dari 2 unit'},
        {id:8, nama:'Erick Andrean', jabatan:'Operator', noHp:'+62 822-2960-4606', units:['DT','SRT','Dozer'], keterangan:'-'},
        {id:9, nama:'Dodiansyah', jabatan:'Operator', noHp:'+62 813-6642-1378', units:['DT'], keterangan:'-'},
        {id:10, nama:'Edo Saputra', jabatan:'Operator', noHp:'+62 813-7373-2866', units:['Dozer','DT'], keterangan:'New Hire'},
        {id:11, nama:'Reski Satrio', jabatan:'Operator', noHp:'+62 813-1111-1111', units:['DT','Dozer'], keterangan:'-'},
        {id:12, nama:'Raja Tapa Purnama', jabatan:'Operator', noHp:'+62 813-2222-2222', units:['DT','Excavator'], keterangan:'-'},
        {id:13, nama:'Ropi Ramadhan', jabatan:'Operator', noHp:'+62 813-3333-3333', units:['DT','SRT'], keterangan:'-'},
        {id:14, nama:'Yendri Oktavian', jabatan:'Operator', noHp:'+62 813-4444-4444', units:['DT'], keterangan:'-'},
        {id:15, nama:'Yoga Budi Setiawan', jabatan:'Operator', noHp:'+62 813-5555-5555', units:['Excavator','DT'], keterangan:'-'},
        {id:16, nama:'Eko Fernando', jabatan:'Operator', noHp:'+62 813-6666-6666', units:['Excavator','Dozer'], keterangan:'-'},
        {id:17, nama:'Alfindikianto2', jabatan:'Operator', noHp:'+62 813-7777-7777', units:['Excavator','Dozer'], keterangan:'-'},
        {id:18, nama:'Jefri Putrantono', jabatan:'Operator', noHp:'+62 813-8888-8888', units:['Dozer','SRT'], keterangan:'-'},
        {id:19, nama:'Afi Bintoro', jabatan:'Operator', noHp:'+62 813-9999-9999', units:['Dozer'], keterangan:'-'},
        {id:20, nama:'Herlangga', jabatan:'Operator', noHp:'+62 814-1111-1111', units:['SRT'], keterangan:'-'},
        {id:21, nama:'Mulyadi Saputra', jabatan:'Operator', noHp:'+62 814-2222-2222', units:['Grader'], keterangan:'-'},
        {id:22, nama:'Febrisan', jabatan:'Operator', noHp:'+62 814-3333-3333', units:['Grader'], keterangan:'-'},
        {id:23, nama:'Agung Setiawan', jabatan:'Operator', noHp:'+62 814-4444-4444', units:['Dozer'], keterangan:'-'},
        {id:24, nama:'Asep Saputra', jabatan:'Operator', noHp:'+62 814-5555-5555', units:['Wheel Loader'], keterangan:'-'},
        {id:25, nama:'Sani Apriando', jabatan:'Operator', noHp:'+62 814-6666-6666', units:['Wheel Loader'], keterangan:'-'},
        {id:26, nama:'Muhamad Libra2', jabatan:'Operator', noHp:'+62 814-7777-7777', units:['Wheel Loader'], keterangan:'-'},
        {id:27, nama:'Joko Purnomo', jabatan:'Operator', noHp:'+62 814-8888-8888', units:['SRT'], keterangan:'-'},
        {id:28, nama:'Sepriyo Wahyudi', jabatan:'Operator', noHp:'+62 814-9999-9999', units:['SRT'], keterangan:'-'},
        {id:29, nama:'Riko Riawan', jabatan:'Operator', noHp:'+62 815-1111-1111', units:['SRT'], keterangan:'-'}
      ],
      groupLeaders: [
        {id:1, nrp:'26000279', nama:'Nathanael S', jabatan:'GL - PIT 5', noHp:'+62 859-6617-4245', pit:'PIT 5'},
        {id:2, nrp:'26000301', nama:'Alpen', jabatan:'GL - PIT 4', noHp:'+62 822-8016-8601', pit:'PIT 4'},
        {id:3, nrp:'26000395', nama:'Kukuh Dwi Indarto', jabatan:'GL - PIT 3', noHp:'+62 821-5294-1017', pit:'PIT 3'},
        {id:4, nrp:'26000163', nama:'Lukas Kristian', jabatan:'GL - EMIRATES', noHp:'+62 857-4893-7400', pit:'EMIRATES'},
        {id:5, nrp:'26000141', nama:'M Irvan Faisal', jabatan:'GL - DISPOSAL RL50', noHp:'+62 852-4201-6585', pit:'DISPOSAL RL50'},
        {id:6, nrp:'26000178', nama:'Dedi Supriyanto', jabatan:'GL - ROM 4', noHp:'+62 821-3645-5590', pit:''},
        {id:7, nrp:'26000402', nama:'Fahrozi Adriansyah', jabatan:'GL - SIMPANG MUGELO', noHp:'+62 856-2885-4231', pit:''},
        {id:8, nrp:'26000374', nama:'Heri Candra', jabatan:'GL - OB PIT 3', noHp:'+62 822-9620-4606', pit:''},
        {id:9, nrp:'26000288', nama:'DanG Saputro', jabatan:'GL - CG PIT 5', noHp:'+62 822-5489-8951', pit:''},
        {id:10, nrp:'26000077', nama:'Jefri Putrantono', jabatan:'GL - NEW CSA', noHp:'+62 813-3799-7344', pit:''},
        {id:11, nrp:'26000292', nama:'Ari Gustiawan', jabatan:'GL - PIT 3 (GL2)', noHp:'+62 813-4444-1111', pit:'PIT 3'},
        {id:12, nrp:'26000184', nama:'Denny Ari Piandi', jabatan:'GL - PIT 3 (GL3)', noHp:'+62 813-4444-2222', pit:'PIT 3'},
        {id:13, nrp:'26000163-2', nama:'Reski Satrio GL', jabatan:'GL - PIT 3 (GL4)', noHp:'+62 813-4444-3333', pit:'PIT 3'},
        {id:14, nrp:'26000101', nama:'Eko Firnando', jabatan:'GL - PIT 3 (GL5)', noHp:'+62 813-4444-4444', pit:'PIT 3'},
        {id:15, nrp:'26000107', nama:'Tri Joni', jabatan:'GL - PIT 4 (GL2)', noHp:'+62 813-5555-1111', pit:'PIT 4'},
        {id:16, nrp:'26000138', nama:'Agung Setiawan GL', jabatan:'GL - PIT 4 (GL3)', noHp:'+62 813-5555-2222', pit:'PIT 4'},
        {id:17, nrp:'26000158', nama:'Febrisan GL', jabatan:'GL - PIT 4 (GL4)', noHp:'+62 813-5555-3333', pit:'PIT 4'},
        {id:18, nrp:'26000076', nama:'Gian Martin Fernandes', jabatan:'GL - PIT 5 (GL2)', noHp:'+62 813-6666-1111', pit:'PIT 5'},
        {id:19, nrp:'26000146', nama:'Mulyadi Saputra GL', jabatan:'GL - PIT 5 (GL3)', noHp:'+62 813-6666-2222', pit:'PIT 5'},
        {id:20, nrp:'26000199', nama:'Septiyo Wahyudi', jabatan:'GL - PIT 5 (GL4)', noHp:'+62 813-6666-3333', pit:'PIT 5'},
        {id:21, nrp:'26000061', nama:'Saparudin', jabatan:'GL - EMIRATES (GL2)', noHp:'+62 813-7777-1111', pit:'EMIRATES'},
        {id:22, nrp:'26000122', nama:'FirmanSyah', jabatan:'GL - EMIRATES (GL3)', noHp:'+62 813-7777-2222', pit:'EMIRATES'},
        {id:23, nrp:'26000391', nama:'Sepri Pajriansyah', jabatan:'GL - DISPOSAL RL50 (GL2)', noHp:'+62 813-8888-1111', pit:'DISPOSAL RL50'}
      ],
      units: [
        {id:1, unitId:'DA548108', nama:'DT 548108', tipe:'DT', merk:'HINO 500', tahun:2021, status:'Aktif', lokasi:'PIT 3'},
        {id:2, unitId:'DA548109', nama:'DT 548109', tipe:'DT', merk:'HINO 500', tahun:2021, status:'Aktif', lokasi:'PIT 3'},
        {id:3, unitId:'E5523', nama:'EX 5523', tipe:'PC2000', merk:'KOMATSU PC2000', tahun:2020, status:'Aktif', lokasi:'PIT 3'},
        {id:4, unitId:'E5524', nama:'EX 5524', tipe:'PC2000', merk:'KOMATSU PC2000', tahun:2020, status:'Aktif', lokasi:'PIT 3'},
        {id:5, unitId:'E5527', nama:'EX 5527', tipe:'PC1250', merk:'KOMATSU PC1250', tahun:2019, status:'Aktif', lokasi:'PIT 3'},
        {id:6, unitId:'D6T-01', nama:'Dozer D6T-01', tipe:'Dozer', merk:'CAT D6T', tahun:2020, status:'Aktif', lokasi:'PIT 4'},
        {id:7, unitId:'SRT5001', nama:'SRT 5001', tipe:'SRT', merk:'SCANIA P450', tahun:2021, status:'Aktif', lokasi:'PIT 5'},
        {id:8, unitId:'WL-02', nama:'WL-02', tipe:'Wheel Loader', merk:'KOMATSU WA470', tahun:2020, status:'Maintenance', lokasi:'Workshop'},
        {id:9, unitId:'GR-01', nama:'Grader 01', tipe:'Grader', merk:'CAT 140K', tahun:2019, status:'Aktif', lokasi:'PIT 4'},
        {id:10, unitId:'E5528', nama:'EX 5528', tipe:'PC2000', merk:'KOMATSU PC2000', tahun:2021, status:'Non Aktif', lokasi:'Pool'},
        {id:11, unitId:'DA548110', nama:'DT 548110', tipe:'DT', merk:'HINO 500', tahun:2021, status:'Aktif', lokasi:'PIT 3'},
        {id:12, unitId:'DA548111', nama:'DT 548111', tipe:'DT', merk:'HINO 500', tahun:2021, status:'Aktif', lokasi:'PIT 3'},
        {id:13, unitId:'DA548112', nama:'DT 548112', tipe:'DT', merk:'HINO 500', tahun:2021, status:'Aktif', lokasi:'PIT 3'},
        {id:14, unitId:'DA548113', nama:'DT 548113', tipe:'DT', merk:'HINO 500', tahun:2021, status:'Maintenance', lokasi:'PIT 3'},
        {id:15, unitId:'E5525', nama:'EX 5525', tipe:'PC2000', merk:'KOMATSU PC2000', tahun:2020, status:'Aktif', lokasi:'PIT 3'},
        {id:16, unitId:'E5526', nama:'EX 5526', tipe:'PC2000', merk:'KOMATSU PC2000', tahun:2020, status:'Aktif', lokasi:'PIT 3'}
      ],
      lokasi: [
        {id:1, nama:'PIT 3', jumlahUnit:26, status:'Aktif'},
        {id:2, nama:'PIT 4', jumlahUnit:18, status:'Aktif'},
        {id:3, nama:'PIT 5', jumlahUnit:12, status:'Aktif'},
        {id:4, nama:'EMIRATES', jumlahUnit:5, status:'Aktif'},
        {id:5, nama:'ROM 4', jumlahUnit:4, status:'Aktif'},
        {id:6, nama:'DISPOSAL RL50', jumlahUnit:3, status:'Aktif'},
        {id:7, nama:'NEW CSA', jumlahUnit:3, status:'Aktif'},
        {id:8, nama:'SIMPANG MUGELO', jumlahUnit:2, status:'Aktif'},
        {id:9, nama:'DISPOSAL TIPO', jumlahUnit:2, status:'Aktif'},
        {id:10, nama:'DISPOSAL BSR', jumlahUnit:2, status:'Aktif'}
      ],
      fleets: [
        {id:'E5523', pit:'PIT 3', kapten:{id:1,nama:'Sardi Saputra',unitId:'DA548108'}, members:[
          {id:2,nama:'Riansyah',unitId:'DA548109'},
          {id:3,nama:'Angga Marantika',unitId:'DA548110'},
          {id:4,nama:'Alfindikianto',unitId:'DA548111'}
        ]},
        {id:'E5524', pit:'PIT 3', kapten:{id:5,nama:'Muhamad Libra',unitId:'DA548112'}, members:[
          {id:6,nama:'Juhirman',unitId:'DA548113'},
          {id:7,nama:'Priyo Irwanto',unitId:'DA548114'},
          {id:9,nama:'Dodiansyah',unitId:'DA548115'}
        ]},
        {id:'E5527', pit:'PIT 3', kapten:{id:8,nama:'Erick Andrean',unitId:'DA548116'}, members:[
          {id:10,nama:'Edo Saputra',unitId:'DA548117'},
          {id:11,nama:'Reski Satrio',unitId:'DA548118'},
          {id:12,nama:'Raja Tapa Purnama',unitId:'DA548119'}
        ]},
        {id:'E5528', pit:'PIT 3', kapten:{id:13,nama:'Ropi Ramadhan',unitId:'DA548120'}, members:[
          {id:14,nama:'Yendri Oktavian',unitId:'DA25160PPA'},
          {id:15,nama:'Yoga Budi Setiawan',unitId:'DA25161PPA'}
        ]},
        {id:'E5525', pit:'PIT 3', kapten:{id:11,nama:'Ari Gustiawan',unitId:'DA52543'}, members:[
          {id:18,nama:'Denny Ari Piandi',unitId:'DA52544'},
          {id:19,nama:'Pito Alpriando',unitId:'DA52545'},
          {id:11,nama:'Reski Satrio',unitId:'DA52546'}
        ]},
        {id:'E5526', pit:'PIT 3', kapten:{id:1,nama:'Sulpiansi',unitId:'DA52539'}, members:[
          {id:2,nama:'Ongky Alexander',unitId:'DA52540'},
          {id:3,nama:'Aldi Saputra',unitId:'DA52541'},
          {id:4,nama:'Raja Tapa Purnama',unitId:'DA52542'}
        ]}
      ],
      shiftInfo: {
        koordinator: {nama:'Asep Dwi Afika', noHp:'+62 853-3123-5756'},
        sectionHead: {nama:'F Joko Yuwono', noHp:'+62 852-3404-1512'},
        deptHead: {nama:'Ngadiyanto', noHp:'+62 812-2616-3082'}
      },
      activities: [
        {teks:'Fleet E5523 di PIT 3 telah diperbarui', oleh:'Admin Produksi', waktu:'10 menit yang lalu'},
        {teks:'Operator DA52544 (Denny Ari Piandi) ditetapkan sebagai Kapten Fleet SRT5010', oleh:'Admin Produksi', waktu:'25 menit yang lalu'},
        {teks:'Data manpower Day Shift diperbarui', oleh:'Asep Dwi Afika', waktu:'1 jam yang lalu'},
        {teks:'Fleet E5526 di PIT 3 telah diperbarui', oleh:'Admin Produksi', waktu:'2 jam yang lalu'}
      ],
      dailyManpower: {},
      laporanRiwayat: [
        {nama:'Laporan Operator & Unit - 27 Apr 2026 (Day Shift)', tanggal:'27/04/2026 10:30 WIB', size:'128 KB'},
        {nama:'Laporan Operator & Unit - 26 Apr 2026 (Night Shift)', tanggal:'26/04/2026 22:15 WIB', size:'126 KB'},
        {nama:'Laporan Operator & Unit - 26 Apr 2026 (Day Shift)', tanggal:'26/04/2026 10:20 WIB', size:'124 KB'},
        {nama:'Laporan Operator & Unit - 25 Apr 2026 (Day Shift)', tanggal:'25/04/2026 10:15 WIB', size:'120 KB'}
      ]
    };
    localStorage.setItem(this.KEY, JSON.stringify(seed));
  },

  load(){ return JSON.parse(localStorage.getItem(this.KEY) || '{}'); },
  save(data){ localStorage.setItem(this.KEY, JSON.stringify(data)); },

  /* ====== AUTH ====== */
  login(username, password){
    const data = this.load();
    return data.users.find(u=>u.username===username && u.password===password);
  },
  currentUser(){
    const u = sessionStorage.getItem('currentUser');
    return u ? JSON.parse(u) : null;
  },
  logout(){
    sessionStorage.removeItem('currentUser');
    window.location.href='index.html';
  },
  requireAuth(){
    const u = this.currentUser();
    if(!u){ window.location.href='index.html'; return null; }
    return u;
  },

  /* ====== GENERIC CRUD ====== */
  list(table){ return this.load()[table] || []; },
  add(table, item){
    const data = this.load();
    if(!data[table]) data[table] = [];
    item.id = item.id || (Date.now() + Math.floor(Math.random()*1000));
    data[table].push(item);
    this.save(data);
    return item;
  },
  update(table, id, patch){
    const data = this.load();
    const idx = data[table].findIndex(x=>x.id==id);
    if(idx>=0){ data[table][idx] = {...data[table][idx], ...patch}; this.save(data); return data[table][idx]; }
    return null;
  },
  remove(table, id){
    const data = this.load();
    data[table] = data[table].filter(x=>x.id!=id);
    this.save(data);
  },
  get(table, id){
    return (this.load()[table]||[]).find(x=>x.id==id);
  },

  /* ====== SHIFT INFO ====== */
  getShiftInfo(){ return this.load().shiftInfo; },
  saveShiftInfo(info){ const d=this.load(); d.shiftInfo=info; this.save(d); },

  /* ====== FLEETS ====== */
  getFleets(pit=null){
    const all = this.load().fleets || [];
    return pit ? all.filter(f=>f.pit===pit) : all;
  },
  saveFleets(fleets){ const d=this.load(); d.fleets=fleets; this.save(d); },
  addFleet(fleet){ const d=this.load(); d.fleets.push(fleet); this.save(d); },
  removeFleet(id){ const d=this.load(); d.fleets=d.fleets.filter(f=>f.id!==id); this.save(d); },

  /* ====== ACTIVITIES ====== */
  addActivity(teks, oleh){
    const d=this.load();
    if(!d.activities) d.activities=[];
    d.activities.unshift({teks, oleh:oleh||'Admin Produksi', waktu:'Baru saja', read:false, ts: Date.now()});
    if(d.activities.length>50) d.activities=d.activities.slice(0,50);
    this.save(d);
    // Auto-update notification badge if App is loaded
    if(typeof App !== 'undefined' && App.updateBadge) App.updateBadge();
  },

  setCurrentUser(u){
    sessionStorage.setItem('currentUser', JSON.stringify(u));
  },

  /* ====== DAILY MANPOWER (date optional, defaults to today) ====== */
  getDailyManpower(date){
    const d = this.load();
    const key = date || '_active';
    return (d.dailyManpower||{})[key] || null;
  },
  saveDailyManpower(dataOrDate, maybeData){
    const d = this.load();
    if(!d.dailyManpower) d.dailyManpower = {};
    if(typeof dataOrDate === 'string'){
      d.dailyManpower[dataOrDate] = maybeData;
    } else {
      d.dailyManpower['_active'] = dataOrDate;
    }
    this.save(d);
  },

  /* ====== LAPORAN ====== */
  addLaporanRiwayat(item){
    const d=this.load();
    if(!d.laporanRiwayat) d.laporanRiwayat=[];
    const newItem = {...item, id: Date.now()};
    d.laporanRiwayat.unshift(newItem);
    this.save(d);
    return newItem;
  }
};
