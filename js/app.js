// js/app.js

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mock Data ---
    const employees = [
        { id: 'TK001', name: 'Nguyễn Trần Thành', department: 'Phòng Giám đốc', role: 'Giám đốc', joinDate: '2020-01-15', status: 'active', avatar: 'https://ui-avatars.com/api/?name=Nguyễn+Trần+Thành&background=ED1C24&color=fff' },
        { id: 'TK054', name: 'Trần Thị Bích Ngọc', department: 'Phòng Nhân sự', role: 'Trưởng phòng', joinDate: '2021-03-10', status: 'active', avatar: 'https://ui-avatars.com/api/?name=Trần+Thị+Bích+Ngọc&background=ED1C24&color=fff' },
        { id: 'TK102', name: 'Lê Hoàng Đạt', department: 'Phòng Kinh doanh 1', role: 'Trưởng phòng', joinDate: '2021-05-20', status: 'active', avatar: 'https://ui-avatars.com/api/?name=Lê+Hoàng+Đạt&background=ED1C24&color=fff' },
        { id: 'TK245', name: 'Phạm Văn Hùng', department: 'Phòng Kinh doanh 2', role: 'Chuyên viên', joinDate: '2022-08-01', status: 'active', avatar: 'https://ui-avatars.com/api/?name=Phạm+Văn+Hùng&background=ED1C24&color=fff' },
        { id: 'TK389', name: 'Đỗ Quyên Quyên', department: 'Phòng Kế toán', role: 'Kế toán viên', joinDate: '2023-01-12', status: 'leave', avatar: 'https://ui-avatars.com/api/?name=Đỗ+Quyên+Quyên&background=64748B&color=fff' },
        { id: 'TK412', name: 'Hoàng Công', department: 'Phòng Kinh doanh 3', role: 'Chuyên viên', joinDate: '2023-11-05', status: 'active', avatar: 'https://ui-avatars.com/api/?name=Hoàng+Công&background=ED1C24&color=fff' },
    ];

    const recentHires = [
        { name: 'Hoàng Công', role: 'Chuyên viên KD', date: '05/11/2023' },
        { name: 'Vũ Thị Xuân', role: 'Hành chính', date: '02/11/2023' },
        { name: 'Ngô Kiến', role: 'Chuyên viên KD', date: '28/10/2023' },
    ];

    // --- Current Date ---
    const dateOpts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('current-date').textContent = new Date().toLocaleDateString('vi-VN', dateOpts);

    // --- Theme Toggle ---
    const themeBtn = document.querySelector('.theme-toggle');
    const htmlEl = document.documentElement;
    
    // Check local storage for theme
    if (localStorage.getItem('theme') === 'dark') {
        htmlEl.setAttribute('data-theme', 'dark');
        themeBtn.innerHTML = '<i class="ph ph-sun"></i>';
    }

    themeBtn.addEventListener('click', () => {
        if (htmlEl.getAttribute('data-theme') === 'dark') {
            htmlEl.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            themeBtn.innerHTML = '<i class="ph ph-moon"></i>';
        } else {
            htmlEl.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeBtn.innerHTML = '<i class="ph ph-sun"></i>';
        }
    });

    // --- Navigation Routing ---
    const navItems = document.querySelectorAll('.sidebar-nav li[data-view]');
    const views = document.querySelectorAll('.view');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active classes
            navItems.forEach(nav => nav.classList.remove('active'));
            views.forEach(view => view.classList.remove('section-active'));

            // Add active class to clicked item
            item.classList.add('active');
            
            // Show target view
            const targetViewId = item.getAttribute('data-view');
            document.getElementById(`view-${targetViewId}`).classList.add('section-active');
        });
    });

    // --- Render Dashboard Recent Hires ---
    const recentListEl = document.getElementById('dashboard-recent-employees');
    recentListEl.innerHTML = recentHires.map(emp => `
        <li class="recent-item">
            <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(emp.name)}&background=ED1C24&color=fff&rounded=true" alt="avatar" style="width: 36px; height: 36px;">
            <div class="recent-info">
                <h4>${emp.name}</h4>
                <p>${emp.role}</p>
            </div>
            <span class="status-badge success">${emp.date}</span>
        </li>
    `).join('');

    // --- Render Chart ---
    const ctx = document.getElementById('hrChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11'],
            datasets: [
                {
                    label: 'Tuyển Mới',
                    data: [42, 56, 35, 68, 85, 40],
                    backgroundColor: '#ED1C24',
                    borderRadius: 4
                },
                {
                    label: 'Nghỉ Việc',
                    data: [15, 12, 18, 10, 14, 8],
                    backgroundColor: '#E2E8F0',
                    borderRadius: 4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(0,0,0,0.05)' }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });

    // --- Render Employee Table ---
    const tbody = document.getElementById('employee-table-body');
    const renderTable = (data) => {
        tbody.innerHTML = data.map(emp => {
            const statusClass = emp.status === 'active' ? 'success' : '';
            const statusText = emp.status === 'active' ? 'Đang làm việc' : 'Đã nghỉ';
            return `
                <tr>
                    <td><strong>${emp.id}</strong></td>
                    <td>
                        <div class="employee-cell">
                            <img src="${emp.avatar}" alt="avt" style="width: 32px; height: 32px; border-radius: 50%;">
                            <span>${emp.name}</span>
                        </div>
                    </td>
                    <td>${emp.department}</td>
                    <td>${emp.role}</td>
                    <td>${emp.joinDate}</td>
                    <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                    <td>
                        <button class="action-btn view-emp" data-id="${emp.id}"><i class="ph ph-eye"></i></button>
                        <button class="action-btn"><i class="ph ph-pencil-simple"></i></button>
                        <button class="action-btn"><i class="ph ph-trash"></i></button>
                    </td>
                </tr>
            `;
        }).join('');
    };
    renderTable(employees);

    // --- Modal Logic ---
    const modal = document.getElementById('employee-modal');
    const modalBody = document.getElementById('employee-modal-body');
    const closeModalBtn = document.querySelector('.close-modal');

    const openModal = (emp) => {
        modalBody.innerHTML = `
            <div class="profile-detail-header">
                <img src="${emp.avatar}" alt="avt">
                <div class="profile-detail-info">
                    <h3>${emp.name}</h3>
                    <p>${emp.role} - ${emp.department}</p>
                </div>
            </div>
            <div class="info-grid">
                <div class="info-item">
                    <span>Mã Nhân Viên</span>
                    <strong>${emp.id}</strong>
                </div>
                <div class="info-item">
                    <span>Trạng Thái</span>
                    <strong>${emp.status === 'active' ? 'Đang làm việc' : 'Đã nghỉ'}</strong>
                </div>
                <div class="info-item">
                    <span>Ngày Gia Nhập</span>
                    <strong>${emp.joinDate}</strong>
                </div>
                <div class="info-item">
                    <span>Hoa Hồng Tích Luỹ</span>
                    <strong>25,400,000 VNĐ</strong>
                </div>
            </div>
        `;
        modal.classList.add('active');
    };

    // Use event delegation for dynamic buttons
    tbody.addEventListener('click', (e) => {
        const btn = e.target.closest('.view-emp');
        if (btn) {
            const empId = btn.getAttribute('data-id');
            const emp = employees.find(e => e.id === empId);
            if (emp) openModal(emp);
        }
    });

    closeModalBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
    });
});
