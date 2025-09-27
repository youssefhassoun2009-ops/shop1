
let userBalance = parseFloat(localStorage.getItem("userBalance")) || 801.866;

// عناصر الرصيد
const balanceDisplay = document.getElementById("balanceAmount");
const mainBalance = document.getElementById("user-balance-main");

// عناصر شريط المشتريات
const purchaseAmount = document.getElementById("purchaseAmount");
const progressBar = document.getElementById("purchaseProgress");

// تحديث الرصيد في الهيدر والصفحة
function updateBalances() {
  if (balanceDisplay) balanceDisplay.textContent = "S.P " + userBalance.toFixed(3);
  if (mainBalance) mainBalance.textContent = "رصيدك الحالي: S.P " + userBalance.toFixed(3);
  localStorage.setItem("userBalance", userBalance);
}

// تحديث شريط المشتريات
function updatePurchaseProgress() {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  let totalSpent = 0;
  orders.forEach(order => {
    totalSpent += parseFloat(order.price.replace("$", ""));
  });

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

// تنفيذ التحديثات الأولية
updateBalances();
updatePurchaseProgress();

// إعداد نافذة الشراء
const modal = document.getElementById("buyModal");
const buyButtons = document.querySelectorAll(".buy-btn");
const contactInput = document.getElementById("contactInput");
let currentProduct = null;

// فتح نافذة الشراء عند الضغط على زر "شراء"
buyButtons.forEach(button => {
  button.addEventListener("click", () => {
    modal.style.display = "flex";

    const productCard = button.closest(".product");
    const name = productCard.querySelector("h4").textContent;
    const desc = productCard.querySelector("p").textContent;
    const priceText = productCard.querySelector(".price").textContent;
    const price = parseFloat(priceText.replace("$", ""));

    currentProduct = { name, desc, price };
    contactInput.value = "";
  });
});

// إغلاق نافذة الشراء
function closeModal() {
  modal.style.display = "none";
}

// إرسال الطلب
function sendContact() {
  const number = contactInput.value.trim();

  if (!currentProduct) return alert("لا يوجد منتج محدد.");
  if (number === "") return alert("يرجى إدخال رقم التواصل.");
  if (currentProduct.price > userBalance) return alert("الرصيد غير كافي.");

  // خصم السعر من الرصيد
  userBalance -= currentProduct.price;
  updateBalances();

  // تخزين الطلب
  const order = {
    name: currentProduct.name,
    desc: currentProduct.desc,
    price: "$" + currentProduct.price,
    number: number
  };

  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.unshift(order);
  localStorage.setItem("orders", JSON.stringify(orders));

  closeModal();
  alert("تم إرسال الطلب بنجاح!");
  updatePurchaseProgress();

  // الانتقال إلى صفحة الطلبات
  setTimeout(() => {
    window.location.href = "../orders/index.html";
  }, 1000);
}

// فتح/إغلاق القائمة الجانبية
function toggleMenu() {
  const sideMenu = document.getElementById("sideMenu");
  const menuIcon = document.getElementById("menuIcon");

  sideMenu.classList.toggle("active");

  if (sideMenu.classList.contains("active")) {
    menuIcon.classList.remove("fa-bars");
    menuIcon.classList.add("fa-times");
  } else {
    menuIcon.classList.remove("fa-times");
    menuIcon.classList.add("fa-bars");
  }
}

const loader = document.getElementById("pageLoader");

document.querySelectorAll("a[href]").forEach(link => {
  link.addEventListener("click", function(e) {
    const href = this.getAttribute("href");
    if (!href || href.startsWith("#")) return;

    e.preventDefault();
    loader.style.display = "flex";

    setTimeout(() => {
      window.location.href = href;
    }, 500); // نصف ثانية
  });
});