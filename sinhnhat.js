const THONG_DIEP = ` Gửi Hưng
Hưng tuổi mới rùi phải ngoan hơn nè, học giỏi hơn nữa nè
cũng như Duy chúc Hưng luôn hạnh phúc, ngày nào cũng có nụ cười trên môi
khi Hưng bùn á, DUY LUÔN Ở BÊN CẠNH VÀ SẴN SÀNG LẮNG NGHE
nếu Hưng có mệt mình cùng sẻ chia
Duy có thể hong hoàn hảo nhưng yêu Hưng thì số 1
iuuu vãi nhooooo:3333333
xin lũi vì làm cái này hơi trễ nhennnnn
                         MÃI IUUUUUU`;

// ==========================================
// THỜI GIAN HIỆU ỨNG
// ==========================================

const THOI_GIAN = 127;

const GIU_HOA = 6;
const TAN_HOA = 3;
const GIU_ANH = 12;
const MO_DAN = 2;

const cauCuoi = "i love youuuuuuuu";

function khoiDong(){

  const $ = s => document.querySelector(s);

  const rand = (a,b) =>
    a + Math.random()*(b-a);

  const chon = a =>
    a[Math.floor(Math.random()*a.length)];

  const tao = (n,f) =>
    Array.from({length:n},(_,i)=>f(i));

  // ==========================================
  // LIÊN KẾT ẢNH KHÔNG CẦN FOLDER
  // ==========================================

  // 39 ảnh đầu
  const dau = tao(
    39,
    i => `./${i+1}.jpg`
  );

  // 15 ảnh nhóm
  const nhom = tao(
    15,
    i => `./n${i+1}.jpg`
  );

  const ANH = [...dau,...nhom];

  // ==========================================
  // DANH SÁCH LỜI CHÚC
  // ==========================================

  const chuc=[

    "Chúc mừng sinh nhật, Gia Hưng",
    "Ước iiiii",
    "luôn luôn cườiii",
    "Hưng có một ngày mới dui dẻ",
    "Mong ngày nào Hưng cũng có chuyện vui để kể",
    "Thêm tuổi mới thật nhiều niềm vui nhé",
    "lun lun ngoan ngoãn",
    "Chúc Hưng thi tốt ngủ ngon ăn thiệt ngon",
    "Hôm nay Hưng sẽ có thật nhiều niềm vui",
    "Mong những điều Hưng ước sẽ thành sự thật",
    "Thương Hưng mọi lúc",
    "Mong Hưng luôn có người bên cạnh để cười cùng",
    "Cảm ơn Hưng đã đến bên tớ",
    "Có mệt thì nghỉ một chút nha",
    "Chúc Hưng thật nhiều bình yên",
    "Thế giới này vui hơn vì có diuu",
    "Nay trời đẹp lém",

    // Lời chúc ảnh nhóm

    "Chúc hội mình còn đi chơi cùng nhau thật lâu",
    "Chụp nhìu nhìu len",
    "Cùng đi hát?????",
    "Cả một trời sao dành tặng Hưng",
    "Mong niềm vui hôm nay theo Hưng suốt năm",
    "Tuổi mới rực rỡ nhé Lâm Gia Hưng"

  ];

  // ==========================================
  // CÂU HỎI MỞ ĐẦU
  // ==========================================

  const cau=[

    "Hưng có thích cái nì khom?",
    "Cậu chắc chứ?",
    "Thử nghĩ lại nha...",
    "Đừng mà, cho tớ cơ hội đi 💔",
    "Thiệt luôn đó hả? 😭",
    "Một lần nữa thôi, năn nỉ đó 🥺",
    "Cảm ơn cậu đã nói thật với tớ 💌"

  ];

  // ==========================================
  // TỪNG CỤM CHỮ CUỐI VIDEO
  // ==========================================

  const cum=[

    "chúc",
    "mừng",
    "tuổi",
    "16",
    "hoa hồng prosperity",
    "của tuiii"

  ];

  const moc=[
    1.45,
    2.53,
    3.61,
    4.69,
    6.19,
    8.41,
    10.15
  ];

  const mau=[
    "#ff99cc",
    "#9cdfef",
    "#fcd7a6",
    "#c7adff"
  ];

  const icon=[
    ..."💗⭐🪐💌🎂🌙🎈🍀🎁🌸🧸🦋"
  ];

  const hop=$("dialog");
  const bay=$("#bay");
  const nhac=$("#nhac");

  const docMay=matchMedia(
    "(orientation:portrait)"
  );

  const loi=$("#loi");
  const tim=$("#tim");

  $("#xemlai")?.remove();

  $("#cau").textContent=cau[0];

  let lan=0;
  let t=-1;
  let dung=false;
  let luot=-1;
  let cot=[];
  let so=0;
  let truoc=0;

  let daDoc=false;
  let daDong=false;

  // ==========================================
  // ẢNH RIÊNG TRONG TRÁI TIM
  // ==========================================

  const anh=new Image();

  let anhSanSang=-1;

  anh.onload=()=>{
    anhSanSang=t;
  };

  anh.src="./anhrieng.jpg";

  // ==========================================
  // STICKER THỎ TRẮNG TUNG TIM
  // ĐÃ NHÚNG SẴN TRONG CODE
  // ==========================================

  const thoTim=new Image();

  thoTim.alt="Thỏ trắng tung tim";

  thoTim.style.cssText=`
    display:block;
    width:100%;
    height:100%;
    min-width:0;
    object-fit:contain;
    pointer-events:none;
    user-select:none;
  `;

  const thoCu=$("#tho").innerHTML;

  function hienTho(){

    if(thoTim.naturalWidth){

      $("#tho").replaceChildren(thoTim);

    }else{

      $("#tho").innerHTML=thoCu;

    }

  }

  thoTim.onload=()=>{

    if(lan===0) hienTho();

  };

  thoTim.src="data:image/webp;base64,"+`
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
au2XelmRpPj/FA==
`.replace(/\s/g,"");

  // ==========================================
  // NHẠC NỀN
  // ==========================================

  nhac.src="./nhac.mp3";

  nhac.loop=true;

  function nghi(){

    return document.hidden ||
           dung ||
           hop.open ||
           docMay.matches;

  }

  function phat(){

    if(nghi()){

      nhac.pause();

    }else if(nhac.paused){

      nhac.play().catch(()=>{});

    }

  }

  phat();

  for(const e of [

    "click",
    "touchend",
    "keydown",
    "visibilitychange"

  ]){

    document.addEventListener(e,phat);

  }

  docMay.addEventListener("change",()=>{

    if(docMay.matches && hop.open){
      hop.close();
    }

    phat();

  });

  // ==========================================
  // CSS HIỆU ỨNG GÕ CHỮ
  // ==========================================

  const css=document.createElement("style");

  css.textContent=`

    .dang-go::after{
      content:"";
      display:inline-block;
      width:2px;
      height:.9em;
      background:currentColor;
      margin-left:.08em;
      vertical-align:middle;
      animation:nhayPhim .75s steps(1) infinite;
    }

    @keyframes nhayPhim{
      50%{
        opacity:0;
      }
    }

    #manYeu{
      position:absolute;
      inset:0;
      pointer-events:none;
      z-index:1;
      display:grid;
      place-items:center;
      background:rgba(3,1,13,.62);
    }

    #manYeu h1{
      display:grid;
      margin:0;
      white-space:pre;
      text-align:left;
      font-size:min(7.8vw,14vh,100px);
      color:#fff6fa;
      text-shadow:
        0 0 8px #ffb9dc,
        0 0 30px #ff69b4;
    }

    #manYeu h1::before{
      content:attr(data-cau);
      visibility:hidden;
    }

    #manYeu h1::before,
    #manYeu span{
      grid-area:1/1;
    }

    #mothu{
      position:relative;
      z-index:2;
    }

  `;

  document.head.append(css);

  // ==========================================
  // ÂM THANH GÕ BÀN PHÍM
  // ==========================================

  let am;
  let tieng;

  function batAm(){

    const AC=
      window.AudioContext ||
      window.webkitAudioContext;

    if(!AC) return;

    if(!am){

      am=new AC();

      const hz=am.sampleRate;

      tieng=am.createBuffer(
        1,
        Math.ceil(hz*.047),
        hz
      );

      const a=tieng.getChannelData(0);

      let nhieu=0;

      for(let i=0;i<a.length;i++){

        const s=i/hz;

        nhieu=
          .6*nhieu+
          .4*(Math.random()*2-1);

        const luc=
          Math.exp(-s*190)+
          (
            s>.017
            ?.43*Math.exp(-220*(s-.017))
            :0
          );

        a[i]=luc*(
          nhieu*.68+
          .13*Math.sin(s*4830)+
          .08*Math.sin(s*10700)
        );

      }

    }

    if(am.state!=="running"){
      am.resume().catch(()=>{});
    }

  }

  document.addEventListener(
    "click",
    batAm,
    true
  );

  function go(kyTu){

    if(
      !/\S/.test(kyTu) ||
      am?.state!=="running" ||
      nghi()
    ) return;

    const phim=am.createBufferSource();

    const volume=am.createGain();

    phim.buffer=tieng;

    phim.playbackRate.value=
      .9+Math.random()*.22;

    volume.gain.value=.42;

    phim.connect(volume).connect(am.destination);

    phim.start();

  }

  // ==========================================
  // NỀN SAO LẤP LÁNH
  // ==========================================

  for(let i=0;i<200;i++){

    const b=document.createElement("b");

    b.textContent=i%10?"•":"✦";

    b.style.cssText=`
      left:${rand(0,100)}%;
      top:${rand(0,100)}%;
      font-size:${i%10?rand(3,10):rand(8,21)}px;
      animation-delay:-${rand(0,5)}s;
    `;

    $("#sao").append(b);

  }

  // ==========================================
  // NÚT KHÔNG
  // ==========================================

  $("#khong").onclick=()=>{

    lan=(lan+1)%cau.length;

    if(lan===0){

      hienTho();

    }else{

      $("#tho").textContent=[
        "",
        "🤔",
        "😿",
        "😭",
        "🐶",
        "🥺",
        "💌"
      ][lan];

    }

    $("#cau").textContent=cau[lan];

    $("#co").hidden=lan===6;

    $("#khong").textContent=
      lan===6
        ?"Hỏi lại"
        :lan>=3
          ?"Bấm Có đi 😭"
          :"Không";

  };

  // ==========================================
  // CỐ ĐỊNH 4 ẢNH MỖI LƯỢT
  // ==========================================

  function chia(n,offset){

    return tao(
      Math.ceil(n/4),
      i=>tao(
        4,
        j=>offset+(4*i+j)%n
      )
    );

  }

  const a=chia(dau.length,0);

  const b=chia(
    nhom.length,
    dau.length
  );

  const ds=[...a,...b];

  const nhip=(
    THOI_GIAN-2.81-3.65-10.27
  )/ds.length;

  const hetDau=a.length*nhip;

  const batNhom=hetDau+3.65;

  const het=ds.length*nhip+3.65;

  const kho=new Map();

  // ==========================================
  // TẢI ẢNH TRỰC TIẾP NGOÀI FOLDER
  // ==========================================

  function layAnh(id){

    if(kho.has(id)){
      return kho.get(id);
    }

    const im=new Image();

    im.alt="Ảnh "+(id+1);

    im.className="anh";

    const goc=ANH[id].replace(
      /\.[^.]+$/,
      ""
    );

    const thu=[

      "jpeg",
      "png",
      "webp",
      "JPG",
      "JPEG",
      "PNG",
      "WEBP"

    ].map(x=>goc+"."+x);

    im.onerror=()=>{

      if(thu.length){

        im.src=thu.shift();

      }else{

        console.warn(
          "Không tìm thấy ảnh",
          ANH[id]
        );

      }

    };

    im.onload=()=>{

      ANH[id]=im.getAttribute("src");

      if(hop.open && so===id){

        $("#lon").src=im.src;

      }

    };

    im.onclick=()=>moAnh(id);

    im.src=ANH[id];

    kho.set(id,im);

    return im;

  }

  ds[0].forEach(layAnh);

  // ==========================================
  // TẠO LỜI CHÚC VÀ ICON
  // ==========================================

  function vat(k,txt,m){

    const v=document.createElement("div");

    v.className=k;

    v.textContent=txt;

    v.style.setProperty("--m",m);

    bay.append(v);

    return v;

  }

  // ==========================================
  // TẠO TỪNG LƯỢT ẢNH BAY
  // ==========================================

  function taoLuot(n){

    luot=n;

    bay.replaceChildren();

    const muc=[.27,.4,.6,.73];

    const nh=n>=a.length;

    const loi=nh
      ?chuc.slice(17)
      :chuc.slice(0,17);

    const giu=[
      ...ds[n],
      ...(ds[n+1]||[])
    ];

    for(const id of kho.keys()){

      if(!giu.includes(id)){
        kho.delete(id);
      }

    }

    giu.forEach(layAnh);

    cot=ds[n].map((id,i)=>{

      const j=(
        n-(nh?a.length:0)
      )*4+i;

      const y=muc.splice(
        Math.floor(Math.random()*muc.length),
        1
      )[0];

      const im=layAnh(id);

      im.style.setProperty(
        "--m",
        mau[i]
      );

      bay.append(im);

      return {

        im,

        txt:vat(
          "chuc",
          loi[j%loi.length],
          mau[(i+2)%4]
        ),

        tren:vat(
          "icon",
          chon(icon),
          mau[i]
        ),

        duoi:vat(
          "icon",
          chon(icon),
          mau[i]
        ),

        x:([1,3,0,2][i]+.5)/4,

        y,

        p:rand(0,6),

        tre:rand(0,.1),

        som:rand(0,.09),

        g:rand(3,7)*(i%2?1:-1)

      };

    });

  }

  function dat(el,x,y,g){

    el.style.transform=`
      translate3d(${x}px,${y}px,0)
      translate(-50%,-50%)
      rotate(${g}deg)
    `;

  }

  function muot(x){

    x=Math.min(
      1,
      Math.max(0,x)
    );

    return x*x*(3-2*x);

  }

  // ==========================================
  // ẢNH, ICON VÀ CHỮ BAY KHÔNG ĐỀU
  // ==========================================

  function bayLen(n,p){

    if(luot!==n){
      taoLuot(n);
    }

    const W=innerWidth;

    const H=innerHeight;

    bay.style.opacity=
      muot(p/.07)*
      muot((1-p)/.07);

    for(const o of cot){

      const v=
        2*(p-o.tre)/(1-o.tre-o.som)-1;

      const q=t+o.p;

      const x=W*(
        o.x+.006*Math.sin(q)
      );

      const h=o.im.offsetHeight/2;

      const k=o.txt.offsetHeight/2;

      const m=Math.max(
        h/H+.1,
        Math.min(
          1-h/H-.1,
          o.y
        )
      );

      const y=H*(
        m-.13*v-
        v*Math.abs(v)**3*
        (v<0?1.21-m:m+.21)
      );

      const z=y+
        (o.y<.5?1:-1)*
        (h+k+H*(.077+.018*Math.sin(q)));

      dat(
        o.im,
        x,
        y,
        o.g+1.6*Math.cos(q)
      );

      dat(
        o.txt,
        x+.009*W*Math.cos(q),
        z,
        2.3*Math.sin(q)
      );

      dat(
        o.tren,
        x+.06*W*Math.sin(q),
        Math.min(y-h,z-k)-.12*H,
        12*Math.cos(q)
      );

      dat(
        o.duoi,
        x+.06*W*Math.cos(q),
        Math.max(y+h,z+k)+.12*H,
        14*Math.sin(q)
      );

    }

  }

  // ==========================================
  // HIỆU ỨNG CHÚC MỪNG TUỔI 16
  // VÀ GÕ CHỮ TRONG THƯ
  // ==========================================

  const noiDung=Array.from(THONG_DIEP);

  let daGo=0;

  function ketThuc(s){

    $("#ket").hidden=false;

    $("#ket").style.opacity=muot(s/1.52);

    const i=moc.filter(
      x=>s>=x
    ).length-1;

    const chu=$("#chu");

    chu.hidden=i<0||i>=6;

    if(!chu.hidden){

      chu.textContent=cum[i];

      chu.className=
        i===3
          ?"vang"
          :i>3
            ?"xanh"
            :"";

      chu.style.opacity=
        muot((s-moc[i])/.26)*
        muot((moc[i+1]-s)/.26);

    }

    if(s<10.27||daDong){
      return;
    }

    $("#thu").hidden=false;

    $("#thu").style.opacity=
      muot((s-10.27)/.91);

    const n=daDoc
      ?noiDung.length
      :Math.min(
        noiDung.length,
        Math.max(
          0,
          Math.floor((s-11.07)/.053)
        )
      );

    if(n===daGo) return;

    const cuoi=
      loi.scrollHeight-
      loi.clientHeight-
      loi.scrollTop<10;

    if(!daDoc){

      go(
        noiDung.slice(daGo,n).join("")
      );

    }

    loi.textContent=
      noiDung.slice(0,n).join("");

    loi.classList.toggle(
      "dang-go",
      n<noiDung.length
    );

    daGo=n;

    if(cuoi){
      loi.scrollTop=loi.scrollHeight;
    }

  }

  // ==========================================
  // ĐIỀU KHIỂN TRÌNH CHIẾU
  // ==========================================

  function ve(){

    $("#hoi").hidden=t>=1.09;

    const u=t-2.81;

    if(u<0) return;

    $("nav").hidden=u>=het+10.27;

    const doi=
      u>=hetDau &&
      u<batNhom;

    $("#tua").hidden=!doi;

    if(doi||u>=het){

      if(bay.childElementCount){
        bay.replaceChildren();
      }

      if(doi){

        $("#tua").style.opacity=
          muot((u-hetDau)/.8)*
          muot((batNhom-u)/.8);

      }else{

        ketThuc(u-het);

      }

      return;

    }

    const v=u<hetDau
      ?u/nhip
      :a.length+(u-batNhom)/nhip;

    bayLen(
      Math.min(
        ds.length-1,
        Math.floor(v)
      ),
      v%1
    );

  }

  function frame(now){

    const dt=truoc
      ?Math.min(.1,(now-truoc)/1000)
      :0;

    truoc=now;

    if(t>=0&&!nghi()){

      t+=dt;

      ve();

    }

    requestAnimationFrame(frame);

  }

  requestAnimationFrame(frame);

  // ==========================================
  // NÚT TẠM DỪNG
  // ==========================================

  $("#dung").onclick=()=>{

    dung=!dung;

    $("#dung").textContent=
      dung?"▶":"Ⅱ";

    phat();

  };

  $("#lai").onclick=()=>{
    location.reload();
  };

  // ==========================================
  // PHÓNG TO ẢNH
  // ==========================================

  let cham=0;

  function moAnh(i){

    so=(i+ANH.length)%ANH.length;

    const im=layAnh(so);

    $("#lon").src=im.src;

    $("#so").textContent=
      (so>=dau.length?"Ảnh nhóm · ":"")+
      (so+1)+"/"+ANH.length;

    if(!hop.open){
      hop.showModal();
    }

    phat();

  }

  $("#truoc").onclick=()=>moAnh(so-1);

  $("#sau").onclick=()=>moAnh(so+1);

  $("#dong").onclick=()=>hop.close();

  hop.onclose=phat;

  $("#lon").ontouchstart=e=>{

    cham=e.touches[0].clientX;

  };

  $("#lon").ontouchend=e=>{

    const d=e.changedTouches[0].clientX-cham;

    if(Math.abs(d)>45){

      moAnh(so-Math.sign(d));

    }

  };

  // ==========================================
  // ĐÓNG VÀ MỞ THƯ
  // ==========================================

  $("#loi").onclick=()=>{

    daDoc=true;

  };

  function dongThu(){

    daDong=true;

    $("#thu").hidden=true;

    $("#cuoi").hidden=false;

    tim.hidden=true;

    tim.replaceChildren();

  }

  $("#tat").onclick=dongThu;

  $("#mothu").onclick=()=>{

    daDong=false;

    daDoc=true;

    $("#cuoi").hidden=true;

    $("#manYeu")?.remove();

    tim.replaceChildren();

    tim.style.opacity="";

    tim.style.filter="";

    loi.scrollTop=0;

  };

  // ==========================================
  // THIẾT KẾ HOA NHIỀU LỚP
  // ==========================================

  const R=rand;

  const TAU=Math.PI*2;

  const bo=[];

  const khung=n=>{

    const el=document.createElement("canvas");

    el.width=el.height=n;

    return el;

  };

  function bongHoa(i){

    const el=khung(288);

    const c=el.getContext("2d",{
      willReadFrequently:true
    });

    c.translate(144,144);

    c.scale(.8,.8);

    const hong=i>=3&&i<=5;

    const [sac,dam,chan,giua,mep]=[

      [338,91,24,61,89],
      [43,14,43,95,100],
      [316,66,20,65,93],
      [351,99,9,36,59],
      [222,99,8,38,62],
      [30,100,25,59,90],
      [209,88,23,74,95],
      [345,86,23,67,98],
      [349,94,17,48,72]

    ][i];

    const hoaHong=[
      6,5,5,4,4,3,3,3,3,3,3
    ];

    const lop=[

      [31,27,22],
      [19,13],
      [8,6],
      hoaHong,
      hoaHong,
      hoaHong,
      [8,6],
      [17,15,13,11,9,8,7,5],
      [8,6]

    ][i];

    let g=R(0,TAU);

    lop.forEach((n,j)=>{

      g+=R(1.9,2.8);

      const k=hong
        ? .75**j
        : 1-j*.12;

      const r=162*k;

      for(let a=0;a<n;a++){

        c.save();

        c.rotate(
          g+TAU*(a+R(-.09,.09))/n
        );

        c.scale(
          r*R(.90,1.03),
          r*R(.87,1.04)
        );

        const w=hong
          ? .77
          : Math.min(.69,3.48/n);

        const h=sac+R(-4,4);

        const l=R(-4,3);

        const mau=(v,d=0)=>
          `hsl(${h+d},${dam}%,${v+l}%)`;

        const p=new Path2D();

        if(hong){

          p.moveTo(-.73,-.17);

          p.bezierCurveTo(
            -.9,-.52,
            -.66,-.97,
            -.22,R(-.98,-.82)
          );

          p.bezierCurveTo(
            R(.06,.4),-1.1,
            .7,-.83,
            .74,-.4
          );

          p.bezierCurveTo(
            .38,-.54,
            -.23,-.24,
            -.36,.12
          );

          p.closePath();

        }else{

          p.moveTo(0,-.075);

          p.bezierCurveTo(
            -w*.4,-.39,
            -w*1.38,-.78,
            -w*.65,-.94
          );

          p.quadraticCurveTo(
            -w*.32,-1.04,
            0,-.99
          );

          p.bezierCurveTo(
            w*.9,-1.08,
            w*1.18,-.76,
            w*.7,-.57
          );

          p.quadraticCurveTo(
            w*.14,-.245,
            0,-.075
          );

        }

        const f=c.createLinearGradient(
          0,-.23,.08,-1
        );

        f.addColorStop(
          0,
          mau(chan)
        );

        f.addColorStop(
          .38,
          mau(giua-(hong?5:8))
        );

        f.addColorStop(
          .78,
          mau(giua+(mep-giua)*.38)
        );

        f.addColorStop(
          1,
          mau(mep,i===5?-19:0)
        );

        c.fillStyle=f;

        c.shadowColor="rgba(36,5,22,.54)";

        c.shadowBlur=hong?9:5;

        c.shadowOffsetY=2;

        c.fill(p);

        c.shadowColor="transparent";

        c.clip(p);

        const sang=c.createLinearGradient(
          -w,0,w,0
        );

        [
          "#22061b70",
          "#ffffff32",
          "#71002b18",
          "#ffffff1f",
          "#14021655"
        ].forEach((m,q)=>{

          sang.addColorStop(q/4,m);

        });

        c.fillStyle=sang;

        c.fillRect(-1,-1.2,2,1.4);

        for(let b=0;b<28;b++){

          const x=R(-1,1)*w;

          c.beginPath();

          c.moveTo(x*.12,-.22);

          c.quadraticCurveTo(
            x*.93,-.68,
            x,-1.05
          );

          c.lineWidth=R(.002,.014);

          c.strokeStyle=b%2
            ?"#ffffff15"
            :"#54032a0c";

          c.stroke();

        }

        c.lineWidth=.014;

        c.strokeStyle=hong
          ?"#fff7de30"
          :"#fff7de55";

        c.stroke(p);

        c.restore();

      }

    });

    // Nhụy hoa

    if(!hong){

      const r=[
        37,48,33,0,0,0,41,11,39
      ][i];

      for(let a=0;a<r*17;a++){

        const u=Math.sqrt(a/(r*17));

        const d=r*u*R(.95,1.06);

        const x=d*Math.cos(a*2.4);

        const y=d*Math.sin(a*2.4);

        const h=i===6
          ?258
          :i===7?347:41;

        const l=
          (i===0||i===6)&&u<.63
            ?14
            :48;

        c.beginPath();

        c.arc(x,y,R(1,3),0,TAU);

        c.fillStyle=
          `hsl(${h+R(-11,12)},93%,${l+R(-15,13)}%)`;

        c.fill();

        c.fillStyle="#fff8c76b";

        c.fillRect(x-1,y-1,1.3,1.3);

      }

    }

    // Tạo độ tự nhiên cho cánh hoa

    const img=c.getImageData(
      0,0,288,288
    );

    const data=img.data;

    const copy=data.slice();

    const wave=(x,y)=>
      3.3*Math.sin(x*.07+y*.04)+
      1.6*Math.sin(x*.135-y*.12)+
      .65*Math.sin(x*.32+y*.41);

    for(let y=0;y<288;y++){

      for(let x=0;x<288;x++){

        const u=Math.round(
          x+wave(y,x)
        );

        const v=Math.round(
          y+wave(x,y)
        );

        const a=(y*288+x)*4;

        const b=(v*288+u)*4;

        if(
          u<0||u>=288||
          v<0||v>=288
        ){

          data[a+3]=0;

          continue;

        }

        const nhieu=
          R(-6,6)+wave(x+y,x)*1.6;

        for(let z=0;z<3;z++){

          data[a+z]=copy[b+z]+nhieu;

        }

        data[a+3]=copy[b+3]||0;

      }

    }

    c.putImageData(img,0,0);

    return el;

  }

  // ==========================================
  // TẢI HOA GỐC NẾU CÓ
  // ==========================================

  let goc=false;

  const nguon=getComputedStyle(
    document.documentElement
  )
    .getPropertyValue("--anh-hoa")
    .trim()
    .replace(/^url\((.*)\)$/,"$1")
    .replace(/^["']|["']$/g,"");

  const hinh=new Image();

  hinh.onload=()=>{

    if(hinh.width!==hinh.height){
      return;
    }

    const d=hinh.width/3;

    for(let i=0;i<9;i++){

      const o=khung(d);

      o.getContext("2d").drawImage(

        hinh,

        (i%3)*d,

        Math.floor(i/3)*d,

        d,d,

        0,0,d,d

      );

      bo[i]=o;

    }

    goc=true;

  };

  hinh.src=nguon||"./hoa.webp";

  function taoTiep(){

    if(goc||bo.length>=9){
      return;
    }

    bo.push(
      bongHoa(bo.length)
    );

    requestAnimationFrame(taoTiep);

  }

  requestAnimationFrame(taoTiep);

  const loai=()=>Math.floor(R(0,9));

  const gioi=x=>
    Math.max(0,Math.min(1,x));

  // ==========================================
  // TẠO CANVAS HIỆU ỨNG HOA
  // ==========================================

  function man(el){

    const v=document.createElement("canvas");

    v.style.cssText=`
      display:block;
      width:100%;
      height:100%;
      pointer-events:none;
    `;

    el.replaceChildren(v);

    return v.getContext("2d");

  }

  function veBong(c,b,x,y,d,g){

    if(d<.5||!bo.length) return;

    const h=bo[b.m%bo.length];

    c.save();

    c.translate(x,y);

    c.rotate(b.g+g);

    c.drawImage(
      h,
      -d/2,
      -d/2,
      d,
      d
    );

    c.restore();

  }

  function chay(c,giay,ham){

    const v=c.canvas;

    const dau=t;

    let cu=-1;

    function lap(){

      if(
        !v.isConnected ||
        v.closest("[hidden]")
      ) return;

      const s=t-dau;

      if(s!==cu&&!nghi()){

        const w=v.clientWidth;

        const h=v.clientHeight;

        const k=Math.min(
          2,
          devicePixelRatio||1,
          2500/Math.max(w,h)
        );

        const a=Math.round(w*k);

        const b=Math.round(h*k);

        if(
          v.width!==a||
          v.height!==b
        ){

          v.width=a;

          v.height=b;

        }

        c.setTransform(k,0,0,k,0,0);

        c.clearRect(0,0,w,h);

        ham(s,w,h);

        cu=s;

      }

      if(s<giay){

        requestAnimationFrame(lap);

      }

    }

    requestAnimationFrame(lap);

  }

  // ==========================================
  // HOA NỞ TOÀN MÀN HÌNH KHI BẤM CÓ
  // ==========================================

  $("#co").onclick=()=>{

    if(t>=0||docMay.matches){
      return;
    }

    t=0;

    phat();

    $("#co").disabled=true;

    $("#khong").disabled=true;

    ds[0].forEach(layAnh);

    const c=man($("#hoa"));

    const r=$("#co").getBoundingClientRect();

    const cx=r.left+r.width/2;

    const cy=r.top+r.height/2;

    const W=innerWidth;

    const H=innerHeight;

    const d=Math.max(
      70,
      Math.sqrt(W*H/80)
    );

    const nx=Math.ceil(W/d);

    const ny=Math.ceil(H/d);

    const bong=[];

    for(let j=0;j<=ny;j++){

      for(let i=0;i<=nx;i++){

        const x=(
          i+R(-.1,.1)
        )/nx;

        const y=(
          j+R(-.1,.1)
        )/ny;

        bong.push({

          x,
          y,

          m:loai(),

          g:R(0,6),

          co:R(2.03,2.6),

          tre:
            Math.hypot(x*W-cx,y*H-cy)/
            Math.hypot(W,H)*.72,

          mo:
            Math.hypot(x-.5,y-.5)*.34

        });

      }

    }

    for(let i=bong.length-1;i>0;i--){

      const j=Math.floor(
        R(0,i+1)
      );

      [bong[i],bong[j]]=[
        bong[j],bong[i]
      ];

    }

    chay(c,2.1,(s,w,h)=>{

      if(s>=2.1){

        c.canvas.remove();

        return;

      }

      for(const b of bong){

        const p=
          1-(1-gioi((s-b.tre)/.49))**3;

        const q=gioi(
          (s-1.24-b.mo)/.61
        )**1.5;

        const x=w*(
          b.x+(b.x<.5?-1:1)*q*.79
        );

        const y=h*(
          b.y+(b.y-.5)*q*.56
        );

        veBong(

          c,

          b,

          x,

          y,

          Math.max(w/nx,h/ny)*
          b.co*p*(1-q*.85),

          p*.55+q*.9

        );

      }

    });

  };

  // ==========================================
  // HÌNH DÁNG TRÁI TIM
  // ==========================================

  const d=
    "M250 86 "+
    "C167 -46 0 14 15 162 "+
    "C24 277 164 367 250 480 "+
    "C336 367 476 277 485 162 "+
    "C500 14 333 -46 250 86 Z";

  const traiTim=new Path2D(d);

  // ==========================================
  // VẼ ẢNH HƯNG BÊN TRONG TRÁI TIM
  // ==========================================

  function veAnh(c,doRo){

    if(!anh.naturalWidth) return;

    const k=Math.max(
      476/anh.naturalWidth,
      480/anh.naturalHeight
    );

    const w=anh.naturalWidth*k;

    const h=anh.naturalHeight*k;

    c.save();

    c.globalAlpha=doRo;

    c.save();

    c.clip(traiTim);

    // Căn ảnh Hưng cầm lá vàng

    c.drawImage(

      anh,

      12-(w-476)*.56,

      4-(h-480)*.4,

      w,

      h

    );

    c.restore();

    c.strokeStyle="#ffe2ea";

    c.lineWidth=3;

    c.shadowColor="#ff86c1";

    c.shadowBlur=c.canvas.width*.026;

    c.stroke(traiTim);

    c.restore();

  }

  // ==========================================
  // NÚT BẤT NGỜ
  // ==========================================

  $("#batngo").onclick=()=>{

    dongThu();

    tim.hidden=false;

    tim.style.width="min(71.5vh,680px)";

    tim.style.height="min(71.5vh,680px)";

    const c=man(tim);

    const v=c.canvas;

    const batDau=t;

    const vien=document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path"
    );

    vien.setAttribute("d",d);

    const bong=[];

    const them=(
      x,y,co,tre,lon=false
    )=>bong.push({

      x,
      y,
      co,
      tre,
      lon,

      m:loai(),

      g:R(0,6),

      tan:Math.min(

        .74,

        Math.hypot(
          x-250,
          y-225
        )/520+

        Math.random()*.21

      )

    });

    // Hoa viền trái tim

    const L=vien.getTotalLength();

    for(let i=0;i<60;i++){

      const p=vien.getPointAtLength(
        L*i/60
      );

      them(

        p.x,

        p.y,

        R(16,33),

        R(0,.52)

      );

    }

    // Hoa nhỏ bên trong

    for(let y=19;y<=475;y+=26){

      for(let x=12;x<=490;x+=27){

        const u=x+R(-6,6);

        const v=y+R(-6,6);

        if(c.isPointInPath(traiTim,u,v)){

          them(

            u,

            v,

            R(41,64)-v*.03,

            .47+v*.0025+R(0,.43)

          );

        }

      }

    }

    // Hoa lớn xen kẽ

    for(let i=0;i<500;i++){

      const x=R(20,480);

      const y=R(18,420);

      const co=R(68,109)-y*.1;

      if(!c.isPointInPath(traiTim,x,y)){
        continue;
      }

      if(

        bong.some(b=>

          b.lon &&

          Math.hypot(
            b.x-x,
            b.y-y
          )<(b.co+co)*.45

        )

      ){

        continue;

      }

      them(

        x,

        y,

        co,

        .51+y*.0023+R(0,.74),

        true

      );

    }

    // ==========================================
    // MÀN HÌNH CHỮ CUỐI
    // ==========================================

    const nen=document.createElement("div");

    nen.id="manYeu";

    nen.style.opacity=0;

    nen.innerHTML="<h1><span></span></h1>";

    nen.firstElementChild.dataset.cau=cauCuoi;

    const chu=nen.querySelector("span");

    $("#cuoi").append(nen);

    const size=Math.max(

      520,

      Math.round(

        tim.clientWidth*

        Math.min(
          2,
          devicePixelRatio||1
        )

      )

    );

    v.width=v.height=size;

    const k=size/520;

    c.setTransform(
      k,0,0,k,10*k,10*k
    );

    let soChu=0;

    let daVeAnh=false;

    let daNo=false;

    // ==========================================
    // HIỆU ỨNG KẾT THÚC
    // ==========================================

    function ket(){

      if(
        !v.isConnected ||
        $("#cuoi").hidden
      ) return;

      if(nghi()){

        return requestAnimationFrame(ket);

      }

      const s=t-batDau;

      const sau=t-Math.max(
        batDau+GIU_HOA,
        anhSanSang
      );

      if(

        sau>=0 &&

        anh.complete &&

        !anh.naturalWidth

      ){

        nen.style.opacity=1;

        nen.textContent=
          "Cậu kiểm tra lại file anhrieng.jpg nha";

        return;

      }

      // ======================================
      // HOA NỞ VÀ TAN DẦN TỪNG BÔNG
      // ======================================

      if(

        !daNo ||

        (
          sau>=0 &&
          anh.naturalWidth &&
          !daVeAnh
        )

      ){

        c.clearRect(
          -10,-10,520,520
        );

        const p=anh.naturalWidth
          ?gioi(sau/TAN_HOA)
          :0;

        if(p>0){

          veAnh(
            c,
            muot(p*1.6)
          );

        }

        for(const b of bong){

          const n=gioi(
            (s-b.tre)/.59
          );

          const u=muot(
            (p-b.tan)/.26
          );

          if(!n||u>=1){
            continue;
          }

          const no=
            1+
            2*(n-1)**3+
            (n-1)**2;

          c.globalAlpha=1-u;

          veBong(

            c,

            b,

            b.x,

            b.y+16*u,

            b.co*no*(1-u),

            no*.55+u*.65

          );

        }

        c.globalAlpha=1;

        daNo=s>=3;

        daVeAnh=p>=1;

      }

      // ======================================
      // GIỮ ẢNH TRONG TRÁI TIM 12 GIÂY
      // ======================================

      const cuoi=
        sau-TAN_HOA-GIU_ANH;

      if(daVeAnh&&cuoi>=0){

        // Mờ dần màn hình

        const m=muot(
          cuoi/MO_DAN
        );

        tim.style.opacity=1-m;

        tim.style.filter=
          "blur("+m*15+"px)";

        nen.style.opacity=m;

        // ====================================
        // GÕ TỪNG CHỮ I LOVE YOU
        // ====================================

        if(cuoi>=MO_DAN){

          const n=Math.min(

            cauCuoi.length,

            1+Math.floor(
              (cuoi-MO_DAN)/.14
            )

          );

          if(n>soChu){

            chu.classList.add(
              "dang-go"
            );

            chu.textContent=
              cauCuoi.slice(0,n);

            go(
              cauCuoi.slice(soChu,n)
            );

            soChu=n;

          }

          if(

            cuoi>

            MO_DAN+
            cauCuoi.length*.14+
            .75

          ){

            chu.classList.remove(
              "dang-go"
            );

            return;

          }

        }

      }

      requestAnimationFrame(ket);

    }

    ket();

  };

}

// ==========================================
// KHỞI ĐỘNG WEBSITE
// ==========================================

if(document.readyState==="loading"){

  document.addEventListener(
    "DOMContentLoaded",
    khoiDong,
    {once:true}
  );

}else{

  khoiDong();

}
// TỰ ĐỘNG BẬT TOÀN MÀN HÌNH
window.addEventListener("click", async function moToanManHinh(e) {
  if (!e.isTrusted) return;

  window.removeEventListener("click", moToanManHinh);

  if (
    document.fullscreenElement ||
    document.webkitFullscreenElement
  ) return;

  const trang = document.documentElement;

  try {
    if (trang.requestFullscreen) {
      await trang.requestFullscreen({
        navigationUI: "hide"
      });
    } else {
      await trang.webkitRequestFullscreen?.();
    }
  } catch {
    // Nếu không hỗ trợ thì thiệp vẫn chạy bình thường
  }
});
