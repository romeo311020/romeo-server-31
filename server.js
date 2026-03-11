const express = require("express");
const app = express();

// بيانات مباريات تجريبية (تقدر تغيرها لاحقًا لأي API Live)
const matches = [
  {
    date: "2026-03-11",
    league: "الدوري المصري",
    home: "الأهلي",
    away: "الزمالك",
    homeLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Al_Ahly_SC_Logo.png/50px-Al_Ahly_SC_Logo.png",
    awayLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Zamalek_SC_Logo.png/50px-Zamalek_SC_Logo.png",
    homeGoals: 1,
    awayGoals: 0,
    status: "LIVE",
    time: "20:00"
  },
  {
    date: "2026-03-12",
    league: "الدوري الإيطالي",
    home: "يوفنتوس",
    away: "ميلان",
    homeLogo: "https://upload.wikimedia.org/wikipedia/en/3/3e/Juventus_FC_2017_logo.png",
    awayLogo: "https://upload.wikimedia.org/wikipedia/en/f/f1/AC_Milan_Logo.png",
    homeGoals: 2,
    awayGoals: 2,
    status: "NS",
    time: "22:00"
  }
];

// نقطة النهاية /matches
app.get("/matches", (req,res)=>{
  res.json(matches);
});

// الخادم يشتغل على المنفذ من Vercel
app.listen(process.env.PORT || 3000, ()=>{
  console.log("Server running");
});