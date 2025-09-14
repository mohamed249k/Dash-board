// البيانات الأولية
const initialData = {
    clients: [
        { id: 1, name: 'أحمد محمد', email: 'ahmed@example.com', phone: '0123456789', status: 'نشط' },
        { id: 2, name: 'سارة علي', email: 'sara@example.com', phone: '0123456788', status: 'نشط' },
        { id: 3, name: 'محمد حسن', email: 'mohamed@example.com', phone: '0123456787', status: 'غير نشط' },
        { id: 4, name: 'فاطمة إبراهيم', email: 'fatma@example.com', phone: '0123456786', status: 'معلق' },
        { id: 5, name: 'علي محمود', email: 'ali@example.com', phone: '0123456785', status: 'نشط' },
        { id: 6, name: 'ريم خالد', email: 'reem@example.com', phone: '0123456784', status: 'نشط' },
        { id: 7, name: 'يوسف أحمد', email: 'youssef@example.com', phone: '0123456783', status: 'غير نشط' },
        { id: 8, name: 'نورا سعيد', email: 'nora@example.com', phone: '0123456782', status: 'معلق' }
    ],
    products: [
        { id: 1, name: 'هاتف ذكي', category: 'إلكترونيات', price: 1200, stock: 15 },
        { id: 2, name: 'لابتوب', category: 'إلكترونيات', price: 3500, stock: 8 },
        { id: 3, name: 'قلم حبر', category: 'أدوات مكتبية', price: 10, stock: 100 },
        { id: 4, name: 'تيشيرت', category: 'ملابس', price: 80, stock: 50 },
        { id: 5, name: 'كتاب برمجة', category: 'كتب', price: 45, stock: 20 },
        { id: 6, name: 'سماعات', category: 'إلكترونيات', price: 150, stock: 30 },
        { id: 7, name: 'حقيبة ظهر', category: 'أكسسوارات', price: 120, stock: 25 },
        { id: 8, name: 'ساعة ذكية', category: 'إلكترونيات', price: 800, stock: 12 }
    ]
};

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة البيانات
    initData();
    
    // تهيئة الوضع الليلي/النهاري
    initTheme();
    
    // تهيئة الشريط الجانبي
    initSidebar();
    
    // تهيئة التنقل
    initNavigation();
    
    // تهيئة البحث
    initSearch();
    
    // تهيئة الجداول
    initTables();
    
    // تهيئة النماذج
    initModals();
    
    // تهيئة الرسوم البيانية
    initCharts();
    
    // تهيئة العدادات المتحركة
    initCounters();
});

// تهيئة البيانات من LocalStorage أو استخدام البيانات الأولية
function initData() {
    if (!localStorage.getItem('clients')) {
        localStorage.setItem('clients', JSON.stringify(initialData.clients));
    }
    
    if (!localStorage.getItem('products')) {
        localStorage.setItem('products', JSON.stringify(initialData.products));
    }
}

// تهيئة الوضع الليلي/النهاري
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    const savedTheme = localStorage.getItem('theme') || 'dark';
    
    // تطبيق الوضع المحفوظ
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    // تحديث الأيقونة
    if (savedTheme === 'light') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
    
    // تبديل الوضع عند النقر
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        if (newTheme === 'light') {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    });
}

// تهيئة الشريط الجانبي
function initSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const sidebarIcon = sidebarToggle.querySelector('i');
    
    // التحقق من حالة الشريط الجانبي في localStorage
    const isCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
    
    if (isCollapsed) {
        sidebar.classList.add('collapsed');
        sidebarIcon.classList.remove('fa-bars');
        sidebarIcon.classList.add('fa-ellipsis-h');
    }
    
    // تبديل حالة الشريط الجانبي
    sidebarToggle.addEventListener('click', function() {
        sidebar.classList.toggle('collapsed');
        localStorage.setItem('sidebarCollapsed', sidebar.classList.contains('collapsed'));
        
        if (sidebar.classList.contains('collapsed')) {
            sidebarIcon.classList.remove('fa-bars');
            sidebarIcon.classList.add('fa-ellipsis-h');
        } else {
            sidebarIcon.classList.remove('fa-ellipsis-h');
            sidebarIcon.classList.add('fa-bars');
        }
    });
    
    // إغلاق الشريط الجانبي على الشاشات الصغيرة
    if (window.innerWidth < 992) {
        sidebar.classList.add('collapsed');
    }
}

// تهيئة التنقل بين الأقسام
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const contentSections = document.querySelectorAll('.content-section');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // إزالة النشاط من جميع العناصر
            navItems.forEach(navItem => navItem.classList.remove('active'));
            
            // إضافة النشاط للعنصر الحالي
            this.classList.add('active');
            
            // إخفاء جميع الأقسام
            contentSections.forEach(section => section.classList.remove('active'));
            
            // إظهار القسم المحدد
            const targetSection = document.getElementById(`${this.dataset.target}-section`);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });
}

// تهيئة وظيفة البحث
function initSearch() {
    const searchInput = document.getElementById('search-input');
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const activeSection = document.querySelector('.content-section.active');
        
        if (activeSection.id === 'clients-section') {
            filterTable('clients-table', searchTerm);
        } else if (activeSection.id === 'products-section') {
            filterTable('products-table', searchTerm);
        }
    });
}

// تصفية الجداول
function filterTable(tableId, searchTerm) {
    const table = document.getElementById(tableId);
    const rows = table.querySelectorAll('tbody tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
}

// تهيئة الجداول
function initTables() {
    // تحميل بيانات العملاء
    loadTableData('clients-table', JSON.parse(localStorage.getItem('clients') || '[]'));
    
    // تحميل بيانات المنتجات
    loadTableData('products-table', JSON.parse(localStorage.getItem('products') || '[]'));
    
    // إضافة فرز للجداول
    initTableSorting('clients-table');
    initTableSorting('products-table');
    
    // إضافة الترقيم
    initPagination('clients-table', 5);
    initPagination('products-table', 5);
}

// تحميل بيانات الجدول
function loadTableData(tableId, data) {
    const table = document.getElementById(tableId);
    const tbody = table.querySelector('tbody');
    tbody.innerHTML = '';
    
    data.forEach(item => {
        const row = document.createElement('tr');
        
        if (tableId === 'clients-table') {
            row.innerHTML = `
                <td>${item.name}</td>
                <td>${item.email}</td>
                <td>${item.phone}</td>
                <td>${item.status}</td>
                <td class="action-buttons">
                    <button class="action-btn edit-btn" data-id="${item.id}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete-btn" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
        } else if (tableId === 'products-table') {
            row.innerHTML = `
                <td>${item.name}</td>
                <td>${item.category}</td>
                <td>${item.price} ر.س</td>
                <td>${item.stock}</td>
                <td class="action-buttons">
                    <button class="action-btn edit-btn" data-id="${item.id}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete-btn" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
        }
        
        tbody.appendChild(row);
    });
    
    // إضافة معالجات الأحداث للأزرار
    addTableEventHandlers(tableId);
}

// إضافة معالجات الأحداث للجدول
function addTableEventHandlers(tableId) {
    const table = document.getElementById(tableId);
    const isClientsTable = tableId === 'clients-table';
    
    // معالجات أحداث زر التعديل
    table.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            const data = JSON.parse(localStorage.getItem(isClientsTable ? 'clients' : 'products'));
            const item = data.find(item => item.id === id);
            
            if (item) {
                openEditModal(isClientsTable ? 'client' : 'product', item);
            }
        });
    });
    
    // معالجات أحداث زر الحذف
    table.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            deleteItem(isClientsTable ? 'clients' : 'products', id);
        });
    });
}

// فتح نموذج التعديل
function openEditModal(type, data) {
    const modal = document.getElementById(`${type}-modal`);
    const form = document.getElementById(`${type}-form`);
    
    // تعبئة النموذج بالبيانات
    Object.keys(data).forEach(key => {
        const input = form.querySelector(`#${type}-${key}`);
        if (input) {
            input.value = data[key];
        }
    });
    
    // إضافة معرف العنصر للنموذج
    form.dataset.editId = data.id;
    
    // فتح النموذج
    modal.classList.add('show');
}

// حذف عنصر
function deleteItem(type, id) {
    if (confirm('هل أنت متأكد من أنك تريد الحذف؟')) {
        const data = JSON.parse(localStorage.getItem(type) || '[]');
        const newData = data.filter(item => item.id !== id);
        
        localStorage.setItem(type, JSON.stringify(newData));
        loadTableData(`${type}-table`, newData);
    }
}

// تهيئة الفرز للجداول
function initTableSorting(tableId) {
    const table = document.getElementById(tableId);
    const headers = table.querySelectorAll('th[data-sort]');
    
    headers.forEach(header => {
        header.addEventListener('click', function() {
            const sortKey = this.dataset.sort;
            const isAscending = this.classList.contains('asc');
            const data = JSON.parse(localStorage.getItem(tableId === 'clients-table' ? 'clients' : 'products'));
            
            // تبديل اتجاه الفرز
            headers.forEach(h => {
                h.classList.remove('asc', 'desc');
                h.querySelector('i').className = 'fas fa-sort';
            });
            
            if (isAscending) {
                this.classList.add('desc');
                this.querySelector('i').className = 'fas fa-sort-down';
            } else {
                this.classList.add('asc');
                this.querySelector('i').className = 'fas fa-sort-up';
            }
            
            // فرز البيانات
            const sortedData = data.sort((a, b) => {
                let valueA = a[sortKey];
                let valueB = b[sortKey];
                
                if (typeof valueA === 'string') {
                    valueA = valueA.toLowerCase();
                    valueB = valueB.toLowerCase();
                }
                
                if (valueA < valueB) return isAscending ? 1 : -1;
                if (valueA > valueB) return isAscending ? -1 : 1;
                return 0;
            });
            
            // إعادة تحميل الجدول
            loadTableData(tableId, sortedData);
        });
    });
}

// تهيئة الترقيم
function initPagination(tableId, itemsPerPage) {
    const table = document.getElementById(tableId);
    const tbody = table.querySelector('tbody');
    const pagination = table.nextElementSibling;
    const prevBtn = pagination.querySelector('#prev-page');
    const nextBtn = pagination.querySelector('#next-page');
    const pageNumbers = pagination.querySelector('.page-numbers');
    
    let currentPage = 1;
    const data = JSON.parse(localStorage.getItem(tableId === 'clients-table' ? 'clients' : 'products') || '[]');
    const totalPages = Math.ceil(data.length / itemsPerPage);
    
    // تحديث الترقيم
    function updatePagination() {
        pageNumbers.innerHTML = '';
        
        for (let i = 1; i <= totalPages; i++) {
            const pageNumber = document.createElement('div');
            pageNumber.className = 'page-number';
            if (i === currentPage) pageNumber.classList.add('active');
            pageNumber.textContent = i;
            pageNumber.addEventListener('click', () => {
                currentPage = i;
                renderTablePage();
                updatePagination();
            });
            
            pageNumbers.appendChild(pageNumber);
        }
        
        prevBtn.disabled = currentPage === 1;
        nextBtn.disabled = currentPage === totalPages;
    }
    
    // عرض صفحة الجدول
    function renderTablePage() {
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const pageData = data.slice(startIndex, endIndex);
        
        loadTableData(tableId, pageData);
    }
    
    // الأزرار السابقة والتالية
    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderTablePage();
            updatePagination();
        }
    });
    
    nextBtn.addEventListener('click', () => {
        if (currentPage < totalPages) {
            currentPage++;
            renderTablePage();
            updatePagination();
        }
    });
    
    // التهيئة الأولية
    updatePagination();
    renderTablePage();
}

// تهيئة النماذج
function initModals() {
    // نماذج العملاء
    const clientModal = document.getElementById('client-modal');
    const clientForm = document.getElementById('client-form');
    const addClientBtn = document.getElementById('add-client-btn');
    
    // نماذج المنتجات
    const productModal = document.getElementById('product-modal');
    const productForm = document.getElementById('product-form');
    const addProductBtn = document.getElementById('add-product-btn');
    
    // فتح نموذج إضافة عميل
    addClientBtn.addEventListener('click', () => {
        clientForm.reset();
        delete clientForm.dataset.editId;
        clientModal.classList.add('show');
    });
    
    // فتح نموذج إضافة منتج
    addProductBtn.addEventListener('click', () => {
        productForm.reset();
        delete productForm.dataset.editId;
        productModal.classList.add('show');
    });
    
    // إغلاق النماذج
    document.querySelectorAll('.close, .close-modal').forEach(closeBtn => {
        closeBtn.addEventListener('click', () => {
            clientModal.classList.remove('show');
            productModal.classList.remove('show');
        });
    });
    
    // إرسال نموذج العميل
    clientForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const clientData = {
            name: document.getElementById('client-name').value,
            email: document.getElementById('client-email').value,
            phone: document.getElementById('client-phone').value,
            status: document.getElementById('client-status').value
        };
        
        saveItem('clients', clientData, this.dataset.editId);
        clientModal.classList.remove('show');
    });
    
    // إرسال نموذج المنتج
    productForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const productData = {
            name: document.getElementById('product-name').value,
            category: document.getElementById('product-category').value,
            price: parseFloat(document.getElementById('product-price').value),
            stock: parseInt(document.getElementById('product-stock').value)
        };
        
        saveItem('products', productData, this.dataset.editId);
        productModal.classList.remove('show');
    });
}

// حفظ عنصر (إضافة أو تعديل)
function saveItem(type, data, editId = null) {
    const items = JSON.parse(localStorage.getItem(type) || '[]');
    
    if (editId) {
        // تعديل عنصر موجود
        const index = items.findIndex(item => item.id === parseInt(editId));
        if (index !== -1) {
            items[index] = { ...items[index], ...data };
        }
    } else {
        // إضافة عنصر جديد
        const newId = items.length > 0 ? Math.max(...items.map(item => item.id)) + 1 : 1;
        items.push({ id: newId, ...data });
    }
    
    localStorage.setItem(type, JSON.stringify(items));
    loadTableData(`${type}-table`, items);
}

// تهيئة الرسوم البيانية
function initCharts() {
    // رسم بياني للمبيعات
    const salesCtx = document.getElementById('sales-chart').getContext('2d');
    const salesChart = new Chart(salesCtx, {
        type: 'line',
        data: {
            labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'],
            datasets: [{
                label: 'المبيعات الشهرية',
                data: [12000, 19000, 15000, 17000, 14000, 16000],
                backgroundColor: 'rgba(4, 129, 255, 0.2)',
                borderColor: 'rgba(4, 129, 255, 1)',
                borderWidth: 2,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: {
                        color: 'var(--text-color)'
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: 'var(--text-color)'
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: 'var(--text-color)'
                    }
                }
            }
        }
    });
    
    // رسم بياني للمستخدمين
    const usersCtx = document.getElementById('users-chart').getContext('2d');
    const usersChart = new Chart(usersCtx, {
        type: 'doughnut',
        data: {
            labels: ['مستخدمون نشطون', 'مستخدمون غير نشطين', 'مستخدمون جدد'],
            datasets: [{
                data: [65, 15, 20],
                backgroundColor: [
                    'rgba(4, 129, 255, 0.8)',
                    'rgba(255, 51, 51, 0.8)',
                    'rgba(0, 200, 83, 0.8)'
                ],
                borderColor: [
                    'rgba(4, 129, 255, 1)',
                    'rgba(255, 51, 51, 1)',
                    'rgba(0, 200, 83, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: 'var(--text-color)',
                        padding: 15
                    }
                }
            }
        }
    });
}

// تهيئة العدادات المتحركة
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.dataset.target);
        let count = 0;
        const duration = 2000; // مدة العد بالمللي ثانية
        const increment = target / (duration / 16); // زيادة كل إطار
        
        const updateCounter = () => {
            if (count < target) {
                count += increment;
                if (count > target) count = target;
                
                if (counter.parentElement.querySelector('h3').textContent === 'الإيرادات') {
                    counter.textContent = `$${Math.floor(count)}`;
                } else {
                    counter.textContent = Math.floor(count);
                }
                
                requestAnimationFrame(updateCounter);
            }
        };
        
        updateCounter();
    });
}