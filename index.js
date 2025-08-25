const root = document.getElementById("root");

// פונקציית הבאת חדשות מה-API
async function fetchNews(from) {
//   בדיקה אם יש כבר קאש ב-LocalStorage
  const cached = localStorage.getItem(from);
  if (cached) {
    console.log("נטען מהקאש");
    return JSON.parse(cached);
  }

  console.log("מביא מה-API...");
  const url = `https://newsapi.org/v2/everything?q=${from}&sortBy=publishedAt&apiKey=636c80c718104599be22d50c7fd39e10`;
  const res = await fetch(url);
  const data = await res.json();

  // שומרים בקאש (ב-LocalStorage)
  localStorage.setItem(from, JSON.stringify(data.articles));

  return data.articles;
}

// יצירת דף הבית – מציג כרטיסי חדשות
async function homePage(from) {
  const articles = await fetchNews(from);
  let html = "<h1>חדשות אחרונות</h1><div class='grid'>";
  articles.forEach((a, i) => {
    html += `
      <div class="card" onclick="navigate('detail', ${i})">
        <img src="${a.urlToImage || "https://via.placeholder.com/300x200"}" alt="">
        <h3>${a.title}</h3>
        <p>מאת: ${a.author || "לא ידוע"}</p>
      </div>
    `;
  });
  html += "</div>";
  renderLayout(html);
}

// דף פרטי כתבה
async function detailPage(index) {
  const articles = await fetchNews();
  const a = articles[index];
  const html = `
    <h1>${a.title}</h1>
    <p><strong>מאת:</strong> ${a.author || "לא ידוע"}</p>
    <img src="${a.urlToImage || "https://via.placeholder.com/600x300"}" style="max-width:100%; border-radius:8px;">
    <p>${a.description || ""}</p>
    <p>${a.content || ""}</p>
    <a href="${a.url}" target="_blank">לכתבה המקורית</a><br><br>
    <button onclick="navigate('home')">חזרה</button>
  `;
  renderLayout(html);
}

// דף יצירת כתבה – נוסיף שלב הבא
function createPage() {
  renderLayout("<h1>דף יצירת כתבה (בשלב הבא)</h1>");
}

// ציור מבנה כללי (תפריט + תוכן)
function renderLayout(content) {
  root.innerHTML = `
    <nav>
      <button id="btnCreate" onclick="createPage()">create post</button>
      <button id="btnNews" onclick="homePage('news')">news</button>
      <button id="btnTesla" onclick="homePage('tesla')">tesla</button>
      <button id="btnApple" onclick="homePage('apple')">apple</button>
      <button id="btnIsrael" onclick="homePage('israel')">israel</button>
    </nav>
    <div id="page">${content}</div>
  `;

  document.getElementById("btnHome").addEventListener("click", () => navigate("home"));
  document.getElementById("btnCreate").addEventListener("click", () => navigate("create"));
}

// ניווט
function navigate(page, param) {
  if (page === "home") {
    homePage("news");
  } else if (page === "create") {
    createPage();
  } else if (page === "detail") {
    detailPage(param);
  }
}

// ברירת מחדל
navigate("home");
