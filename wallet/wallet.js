
let userBalance = parseFloat(localStorage.getItem("userBalance")) || 801.866;

// عناصر الرصيد
const balanceDisplay = document.getElementById("balanceAmount");
const walletBalance = document.getElementById("walletBalance");
const walletSpent = document.getElementById("walletSpent");

// تحديث الرصيد في الهيدر والصفحة
function updateBalances() {
  if (balanceDisplay) balanceDisplay.textContent = "S.P " + userBalance.toFixed(3);
  if (walletBalance) walletBalance.textContent = "S.P " + userBalance.toFixed(3);
  localStorage.setItem("userBalance", userBalance);
}

// حساب المبلغ المصروف من الطلبات
function calculateSpent() {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  let totalSpent = 0;
  orders.forEach(order => {
    totalSpent += parseFloat(order.price.replace("$", ""));
  });
  if (walletSpent) walletSpent.textContent = "S.P " + totalSpent.toFixed(3);
}

// تحديث شريط المشتريات في الهيدر
function updatePurchaseProgress() {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  let totalSpent = 0;
  orders.forEach(order => {
    totalSpent += parseFloat(order.price.replace("$", ""));
  });

  const progressBar = document.getElementById("purchaseProgress");
  const purchaseAmount = document.getElementById("purchaseAmount");

  if (purchaseAmount) purchaseAmount.textContent = totalSpent.toFixed(2) + "$";
  if (progressBar) {
    let percent = (totalSpent / 1000) * 100;
    if (percent > 100) percent = 100;
    progressBar.style.width = percent + "%";
  }
}

// عرض اسم المستخدم في القائمة الجانبية
const savedName = localStorage.getItem("username");
const usernameDisplay = document.getElementById("usernameDisplay");
if (savedName && usernameDisplay) {
  usernameDisplay.textContent = "مرحبا، " + savedName;
}

// فتح وإغلاق القائمة الجانبية
function toggleMenu() {
  const sideMenu = document.getElementById("sideMenu");
  const menuIcon = document.getElementById("menuIcon");

  if (!sideMenu || !menuIcon) return;

  sideMenu.classList.toggle("active");

  if (sideMenu.classList.contains("active")) {
    menuIcon.classList.remove("fa-bars");
    menuIcon.classList.add("fa-times");
  } else {
    menuIcon.classList.remove("fa-times");
    menuIcon.classList.add("fa-bars");
  }
}

// مودال تحميل عند التنقل بين الصفحات
const loader = document.getElementById("pageLoader");
document.querySelectorAll("a[href]").forEach(link => {
  link.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (!href || href.startsWith("#")) return;

    e.preventDefault();
    if (loader) loader.style.display = "flex";

    setTimeout(() => {
      window.location.href = href;
    }, 500);
  });
});

// تشغيل الوظائف الأساسية عند تحميل الصفحة
updateBalances();
calculateSpent();
updatePurchaseProgress();