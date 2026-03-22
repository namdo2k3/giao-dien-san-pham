function openModal(name, price, img, desc) {
    document.getElementById("modalName").innerText = name;
    document.getElementById("modalPrice").innerText = price;
    document.getElementById("modalImg").src = img;
    document.getElementById("modalDesc").innerText = desc;
    document.getElementById("productModal").style.display = "block";
}

function closeModal() {
    document.getElementById("productModal").style.display = "none";
}

// Đóng modal khi click ra ngoài vùng trắng
window.onclick = function(event) {
    let modal = document.getElementById("productModal");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}
const swiper = new Swiper('.swiper', {
    // Cấu hình chuyển slide mượt mà
    loop: true,
    effect: 'fade', // Hiệu ứng mờ dần (thay bằng 'slide' nếu muốn trượt ngang)
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },

    // Phân trang (dấu chấm)
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },

    // Nút mũi tên
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
});
function openModal(name, price, img, desc) {
    document.getElementById("modalName").innerText = name;
    document.getElementById("modalPrice").innerText = price;
    document.getElementById("modalImg").src = img;
    document.getElementById("modalDesc").innerText = desc;
    
    // Hiển thị modal
    document.getElementById("productModal").style.display = "block";
    
    // Ngăn cuộn trang web khi đang mở modal
    document.body.style.overflow = "hidden";
}

function closeModal() {
    document.getElementById("productModal").style.display = "none";
    document.body.style.overflow = "auto";
}

// Đóng modal khi click ra ngoài vùng trắng
window.onclick = function(event) {
    let modal = document.getElementById("productModal");
    if (event.target == modal) {
        closeModal();
    }
}

function showMore(button) {
    // Tìm nhóm sản phẩm của riêng hãng đó
    const parent = button.closest('.category-block');
    const hiddenProducts = parent.querySelectorAll('.hidden-item');

    hiddenProducts.forEach(item => {
        item.style.display = 'block'; // Hiện sản phẩm
    });

    // Sau khi hiện xong thì ẩn nút "Xem thêm"
    button.parentElement.style.display = 'none';
}

function openProductModal(button) {
    // 1. Lấy dữ liệu từ thuộc tính data- của nút được click
    const name = button.getAttribute('data-name');
    const price = button.getAttribute('data-price');
    const img = button.getAttribute('data-img');
    const desc = button.getAttribute('data-desc');
    const brand = button.getAttribute('data-brand');

    // 2. Điền dữ liệu vào các phần tử trong Modal
    document.getElementById('modalName').innerText = name;
    document.getElementById('modalPrice').innerText = price;
    document.getElementById('modalImg').src = img;
    document.getElementById('modalDesc').innerText = desc;
    document.getElementById('modalBrand').innerText = brand;

    // 3. Hiển thị Modal
    document.getElementById('productModal').style.display = "block";
}

function closeModal() {
    document.getElementById('productModal').style.display = "none";
}

// Đóng modal khi click ra ngoài vùng nội dung
window.onclick = function(event) {
    const modal = document.getElementById('productModal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

let count = 0; // Biến lưu số lượng sản phẩm

function addToCart() {
    // 1. Lấy số lượng từ ô input trong modal
    const quantityInput = document.querySelector('.qty-input input');
    const quantityToAdd = parseInt(quantityInput.value);

    // 2. Cộng dồn vào biến tổng
    count += quantityToAdd;

    // 3. Cập nhật hiển thị lên icon giỏ hàng
    const cartCountElement = document.getElementById('cart-count');
    cartCountElement.innerText = count;

    // 4. Hiệu ứng thông báo nhỏ (tùy chọn)
    alert("Đã thêm " + quantityToAdd + " sản phẩm vào giỏ hàng!");
    
    // 5. Đóng modal sau khi thêm (tùy chọn)
    // closeModal(); 
}

let cart = [];

// Đóng mở giỏ hàng
function toggleCart() {
    document.getElementById('mini-cart').classList.toggle('active');
}

// Gán sự kiện cho icon giỏ hàng ở sidebar để mở cart
document.getElementById('cart-icon').onclick = toggleCart;

function addToCart() {
    // Lấy thông tin từ modal
    const name = document.getElementById('modalName').innerText;
    const priceText = document.getElementById('modalPrice').innerText;
    const price = parseInt(priceText.replace(/\D/g, '')); // Chuyển "3.200.000 VNĐ" thành số 3200000
    const img = document.getElementById('modalImg').src;
    const qty = parseInt(document.querySelector('.qty-input input').value);

    // Kiểm tra sản phẩm đã có trong giỏ chưa
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.qty += qty;
    } else {
        cart.push({ name, price, img, qty });
    }

    renderCart();
    alert("Đã thêm vào giỏ!");
}

function renderCart() {
    const list = document.getElementById('cart-items-list');
    const countLabel = document.getElementById('cart-count');
    const totalLabel = document.getElementById('cart-total-amount');
    
    list.innerHTML = "";
    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {
        total += item.price * item.qty;
        count += item.qty;
        
        list.innerHTML += `
            <div class="cart-item">
                <img src="${item.img}">
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <span class="item-qty">${item.qty}</span>
                    <span class="item-price">${(item.price * item.qty).toLocaleString()}đ</span>
                </div>
                <span class="remove-item" onclick="removeItem(${index})">&times;</span>
            </div>
        `;
    });

    countLabel.innerText = count;
    totalLabel.innerText = total.toLocaleString() + "đ";
}

function removeItem(index) {
    cart.splice(index, 1);
    renderCart();
}

// Mở modal thanh toán khi nhấn nút ở giỏ hàng
document.querySelector('.btn-checkout').addEventListener('click', function() {
    document.getElementById('checkout-modal').style.display = 'block';
    toggleCart(); // Đóng mini-cart lại
});

function closeCheckout() {
    document.getElementById('checkout-modal').style.display = 'none';
}

function validateStep1() {
    // Lấy giá trị
    const name = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();

    // Reset lỗi cũ
    document.querySelectorAll('.error-msg').forEach(el => el.innerText = '');
    let isValid = true;

    // Validate Họ tên
    if (name === "") {
        document.getElementById('name-error').innerText = "Vui lòng nhập họ tên";
        isValid = false;
    }

    // Validate Email (Sử dụng Regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById('email-error').innerText = "Email không hợp lệ";
        isValid = false;
    }

    // Validate Số điện thoại (10 chữ số)
    const phoneRegex = /^(0[3|5|7|8|9])([0-9]{8})$/;
    if (!phoneRegex.test(phone)) {
        document.getElementById('phone-error').innerText = "SĐT phải là 10 số (Vd: 09...)";
        isValid = false;
    }

    // Validate Địa chỉ
    if (address.length < 10) {
        document.getElementById('address-error').innerText = "Vui lòng nhập địa chỉ cụ thể hơn";
        isValid = false;
    }

    // Nếu tất cả ok thì qua bước 2
    if (isValid) {
        document.getElementById('step-1').classList.remove('active');
        document.getElementById('step-2').classList.add('active');
    }
}

// Xử lý hiện/ẩn thông tin ngân hàng
document.querySelectorAll('input[name="payment"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
        const bankInfo = document.getElementById('bank-info');
        bankInfo.style.display = (e.target.value === 'Bank') ? 'block' : 'none';
    });
});

function completeOrder() {
    // Hiển thị dữ liệu sang bước 3
    document.getElementById('res-name').innerText = document.getElementById('fullname').value;
    document.getElementById('res-phone').innerText = document.getElementById('phone').value;
    document.getElementById('res-address').innerText = document.getElementById('address').value;
    
    const payMethod = document.querySelector('input[name="payment"]:checked').value;
    document.getElementById('res-payment').innerText = payMethod === 'COD' ? "Thanh toán khi nhận hàng" : "Chuyển khoản ngân hàng";

    document.getElementById('step-2').classList.remove('active');
    document.getElementById('step-3').classList.add('active');
}

function buyNowFromModal() {
    // 1. Đóng modal chi tiết sản phẩm
    closeModal(); 
    
    // 2. Đợi một chút để hiệu ứng mượt mà rồi mở modal thanh toán
    setTimeout(() => {
        document.getElementById('checkout-modal').style.display = 'block';
        
        // Reset về bước 1 nếu trước đó đang ở bước khác
        document.querySelectorAll('.checkout-step').forEach(step => step.classList.remove('active'));
        document.getElementById('step-1').classList.add('active');
        
        // Cuộn lên đầu modal thanh toán
        document.querySelector('.checkout-container').scrollTop = 0;
    }, 300);
}

// Hàm closeModal của bạn (nếu chưa có hoặc muốn tối ưu)
function closeModal() {
    document.getElementById('productModal').style.display = "none";
}