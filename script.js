document.addEventListener('DOMContentLoaded', function () {

    // 1. التحكم في قائمة الروابط السريعة (+)
    const addBtn = document.getElementById('dropdownMenuButton');
    const dropdownMenu = document.querySelector('.dropdown-menu');

    if (addBtn && dropdownMenu) {
        addBtn.addEventListener('click', function (event) {
            event.stopPropagation();
            // إغلاق قائمة الدخول لو كانت مفتوحة
            if (loginMenu) loginMenu.classList.remove('show-login');
            dropdownMenu.classList.toggle('show');
        });
    }

    // 2. التحكم في قائمة تسجيل الدخول
    const loginToggleBtn = document.getElementById('loginToggleBtn');
    const loginMenu = document.getElementById('loginMenu');

    if (loginToggleBtn && loginMenu) {
        loginToggleBtn.addEventListener('click', function (event) {
            event.preventDefault();
            event.stopPropagation();
            // إغلاق قائمة الروابط لو كانت مفتوحة
            if (dropdownMenu) dropdownMenu.classList.remove('show');
            loginMenu.classList.toggle('show-login');
        });
    }

    // 3. إغلاق أي قائمة مفتوحة عند الضغط في مكان فارغ خارجها
    document.addEventListener('click', function (event) {
        if (addBtn && dropdownMenu && !addBtn.contains(event.target) && !dropdownMenu.contains(event.target)) {
            dropdownMenu.classList.remove('show');
        }
        if (loginToggleBtn && loginMenu && !loginToggleBtn.contains(event.target) && !loginMenu.contains(event.target)) {
            loginMenu.classList.remove('show-login');
        }
    });

});
