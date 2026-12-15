// المنتظر لحين تحميل عناصر الصفحة بالكامل قبل تشغيل الأكواد
document.addEventListener('DOMContentLoaded', function () {

    // 1. تحديد العناصر من الـ HTML باستخدام الـ ID والـ Class
    const addBtn = document.getElementById('dropdownMenuButton'); // زر علامة الزائد (+)
    const dropdownMenu = document.querySelector('.dropdown-menu'); // القائمة المنسدلة

    // 2. إضافة حدث الضغط (Click) على زر علامة الزائد (+)
    addBtn.addEventListener('click', function (event) {
        // منع انتشار الحدث لباقي الصفحة حتى لا تقفل القائمة فور فتحها
        event.stopPropagation();
        
        // تبديل فئة "show" (لو موجودة يتم إزالتها، ولو مش موجودة يتم إضافتها)
        dropdownMenu.classList.toggle('show');
    });

    // 3. إضافة حدث الضغط في أي مكان في الشاشة لإغلاق القائمة
    document.addEventListener('click', function (event) {
        // التحقق مما إذا كان الضغط تم خارج زر الزائد وخارج القائمة المنسدلة
        if (!addBtn.contains(event.target) && !dropdownMenu.contains(event.target)) {
            // إزالة فئة "show" لإخفاء القائمة
            dropdownMenu.classList.remove('show');
        }
    });

});
// دالة حفظ بيانات تسجيل الدخول
function handleLogin(event) {
    event.preventDefault(); // لمنع إعادة تحميل الصفحة

    // جلب البيانات من خانات الإدخال (تأكد إن الـ id مطابق للي عندك في HTML)
    const userData = {
        name: document.getElementById('userName').value,
        age: document.getElementById('userAge').value,
        dob: document.getElementById('userDob').value,
        email: document.getElementById('userEmail').value
    };

    // حفظ البيانات في المتصفح
    localStorage.setItem('scoutUser', JSON.stringify(userData));

    alert('تم تسجيل الدخول بنجاح يا ' + userData.name);
    // إخفاء فورم الدخول أو تحديث الشاشة لإظهار الاسم
    updateUserUI();
}

// دالة إظهار اسم المستخدم بعد الدخول
function updateUserUI() {
    const savedUser = localStorage.getItem('scoutUser');
    if (savedUser) {
        const user = JSON.parse(savedUser);
        // تغيير نص زرار تسجيل الدخول لاسم المستخدم
        const loginBtn = document.getElementById('loginBtn');
        if (loginBtn) {
            loginBtn.textContent = 'أهلاً، ' + user.name;
        }
    }
}

// تشغيل الفحص أول ما الصفحة تفتح
window.onload = updateUserUI;
