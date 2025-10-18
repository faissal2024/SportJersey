const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const closeBtn = document.createElement('span');

closeBtn.innerHTML = '&times;';
closeBtn.classList.add('close-btn');
navLinks.appendChild(closeBtn);

menuToggle.addEventListener('click', () => {
  navLinks.classList.add('active');
});

closeBtn.addEventListener('click', () => {
  navLinks.classList.remove('active');
});

// اغلق القائمة عند الضغط على أي رابط
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});


      // تابع الإضافة للسلة
  function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({name, price: Number(price)});
    localStorage.setItem("cart", JSON.stringify(cart));
    alert('تم إضافة المنتج إلى السلة ✅');
  }

  // نضيف مستمع حدث لكل الأزرار ذات الصنف buy-btn
  document.querySelectorAll('.buy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-name');
      const price = btn.getAttribute('data-price');
      addToCart(name, price);
    });
  });




  document.querySelectorAll('.buy-btn').forEach(button => {
    button.addEventListener('click', () => {
      // نحدد العنصر الأب الذي يحتوي النصوص (يكون هو div padding:15px ...)
      const parentDiv = button.closest('div[style*="padding:15px"]');
      
      // نلتقط اسم المنتج من h3 داخل هذا الأب
      const name = parentDiv.querySelector('h3').textContent.trim();
      
      // نلتقط سعر المنتج من <p> الذي يحتوي على $ (عادة السعر)
      // ناخذ كل <p> داخل parentDiv ونختار اللي يبدأ بـ $ أو يحتوي $
      let price = '';
      parentDiv.querySelectorAll('p').forEach(p => {
        if (p.textContent.includes('$')) {
          price = p.textContent.trim();
        }
      });

      alert(`لقد اخترت المنتج: ${name}\nالسعر: ${price}`);
    });
  });

