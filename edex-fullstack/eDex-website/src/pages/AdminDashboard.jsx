import React, { useState } from 'react';
import axios from 'axios';

// Add to your index.html <head>:
// <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
// <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css" rel="stylesheet">

const AdminDashboard = ({ onBack, courses, refreshCourses }) => {
    const [newCourse, setNewCourse] = useState({ title: '', description: '', price: '', image: '' });
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState(null);
    const [deleteConfirm, setDeleteConfirm] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    const handleAddCourse = async (e) => {
        e.preventDefault();
        setLoading(true);
        const token = localStorage.getItem('token');
        try {
            await axios.post('http://localhost:5000/api/courses', newCourse, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setNewCourse({ title: '', description: '', price: '', image: '' });
            refreshCourses();
            showToast('Course added successfully!');
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to add course', 'danger');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdatePrice = async (id, price) => {
        const token = localStorage.getItem('token');
        try {
            await axios.put(`http://localhost:5000/api/courses/${id}`, { price }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            refreshCourses();
            showToast('Price updated!');
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to update price', 'danger');
        }
    };

    const handleDeleteCourse = async (id) => {
        const token = localStorage.getItem('token');
        try {
            await axios.delete(`http://localhost:5000/api/courses/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            refreshCourses();
            setDeleteConfirm(null);
            showToast('Course deleted.');
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to delete course', 'danger');
        }
    };

    const filteredCourses = (courses || []).filter(c =>
        c.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalValue = (courses || []).reduce((s, c) => s + Number(c.price || 0), 0);
    const avgPrice = (courses || []).length > 0 ? Math.round(totalValue / courses.length) : 0;

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');

                :root {
                    --blue:        #5865f2;
                    --blue-dark:   #3a45b0;
                    --blue-light:  #eef0fe;
                    --orange:      #f5a623;
                    --orange-dark: #d4891a;
                    --orange-light:#fff5e0;
                    --bg:          #f4f5fb;
                    --white:       #ffffff;
                    --border:      #e4e6f0;
                    --text:        #1a1d3b;
                    --muted:       #6b7280;
                    --danger:      #ef4444;
                    --danger-bg:   #fef2f2;
                }

                * { box-sizing: border-box; margin: 0; padding: 0; }
                body {
                    font-family: 'Plus Jakarta Sans', sans-serif !important;
                    background: var(--bg) !important;
                    color: var(--text) !important;
                }

                .adm-wrap { display: flex; min-height: 100vh; }

                /* ── Sidebar ── */
                .adm-sidebar {
                    width: 250px;
                    min-height: 100vh;
                    background: var(--blue-dark);
                    position: fixed;
                    top: 0; left: 0;
                    display: flex;
                    flex-direction: column;
                    z-index: 200;
                    box-shadow: 4px 0 18px rgba(58,69,176,.18);
                }
                .adm-logo {
                    padding: 28px 24px 22px;
                    border-bottom: 1px solid rgba(255,255,255,.1);
                }
                .adm-logo h2 {
                    font-size: 1.4rem;
                    font-weight: 800;
                    color: #fff;
                    letter-spacing: -.5px;
                    font-style: italic;
                }
                .adm-logo h2 span { color: var(--orange); }
                .adm-logo p {
                    font-size: .72rem;
                    color: rgba(255,255,255,.4);
                    margin-top: 3px;
                    font-weight: 500;
                    letter-spacing: .5px;
                    text-transform: uppercase;
                }

                .adm-nav { flex: 1; padding: 18px 12px; }
                .adm-nav-section-label {
                    font-size: .67rem;
                    font-weight: 700;
                    color: rgba(255,255,255,.3);
                    text-transform: uppercase;
                    letter-spacing: 1.2px;
                    padding: 0 12px;
                    margin: 12px 0 5px;
                }
                .adm-nav-btn {
                    display: flex;
                    align-items: center;
                    gap: 11px;
                    width: 100%;
                    padding: 10px 14px;
                    border-radius: 10px;
                    background: none;
                    border: none;
                    color: rgba(255,255,255,.58);
                    font-size: .875rem;
                    font-weight: 500;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    cursor: pointer;
                    transition: all .17s;
                    text-align: left;
                    margin-bottom: 2px;
                }
                .adm-nav-btn i { font-size: 1rem; width: 18px; flex-shrink: 0; }
                .adm-nav-btn:hover { background: rgba(255,255,255,.09); color: #fff; }
                .adm-nav-btn.active {
                    background: var(--orange);
                    color: #1a1d3b;
                    font-weight: 700;
                    box-shadow: 0 4px 14px rgba(245,166,35,.3);
                }
                .adm-sidebar-foot {
                    padding: 14px 12px;
                    border-top: 1px solid rgba(255,255,255,.08);
                }

                /* ── Main ── */
                .adm-main { margin-left: 250px; flex: 1; display: flex; flex-direction: column; }

                /* ── Topbar ── */
                .adm-topbar {
                    background: var(--white);
                    border-bottom: 1px solid var(--border);
                    padding: 14px 30px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    position: sticky;
                    top: 0;
                    z-index: 100;
                    box-shadow: 0 1px 6px rgba(0,0,0,.05);
                }
                .adm-topbar-title { font-size: 1.1rem; font-weight: 700; color: var(--text); }
                .adm-topbar-sub { font-size: .75rem; color: var(--muted); margin-top: 1px; }
                .adm-topbar-right { display: flex; align-items: center; gap: 12px; }

                .adm-live-pill {
                    display: inline-flex; align-items: center; gap: 5px;
                    background: #ecfdf5; color: #065f46;
                    font-size: .72rem; font-weight: 700;
                    padding: 4px 11px; border-radius: 20px;
                    border: 1px solid #a7f3d0;
                }
                .adm-avatar {
                    width: 36px; height: 36px; border-radius: 50%;
                    background: var(--blue);
                    display: flex; align-items: center; justify-content: center;
                    color: #fff; font-weight: 700; font-size: .9rem;
                }

                /* ── Body ── */
                .adm-body { padding: 26px 30px; display: flex; flex-direction: column; gap: 22px; }

                /* ── Stats ── */
                .adm-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
                .adm-stat-card {
                    background: var(--white);
                    border: 1px solid var(--border);
                    border-radius: 14px;
                    padding: 20px 22px;
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    transition: box-shadow .2s, transform .2s;
                    box-shadow: 0 1px 3px rgba(0,0,0,.04);
                }
                .adm-stat-card:hover { box-shadow: 0 6px 20px rgba(88,101,242,.1); transform: translateY(-2px); }
                .adm-stat-icon {
                    width: 50px; height: 50px; border-radius: 13px;
                    display: flex; align-items: center; justify-content: center;
                    font-size: 1.3rem; flex-shrink: 0;
                }
                .si-blue   { background: var(--blue-light); color: var(--blue); }
                .si-orange { background: var(--orange-light); color: var(--orange-dark); }
                .si-green  { background: #ecfdf5; color: #059669; }
                .adm-stat-num { font-size: 1.7rem; font-weight: 800; color: var(--text); letter-spacing: -.5px; }
                .adm-stat-lbl { font-size: .77rem; color: var(--muted); font-weight: 500; margin-top: 3px; }

                /* ── Cards ── */
                .adm-card {
                    background: var(--white);
                    border: 1px solid var(--border);
                    border-radius: 16px;
                    overflow: hidden;
                    box-shadow: 0 1px 4px rgba(0,0,0,.04);
                }
                .adm-card-head {
                    padding: 16px 24px;
                    border-bottom: 1px solid var(--border);
                    display: flex; align-items: center; justify-content: space-between;
                    background: #fafbff;
                }
                .adm-card-head h3 {
                    font-size: .93rem; font-weight: 700; color: var(--text);
                    display: flex; align-items: center; gap: 8px;
                }
                .adm-card-head h3 i { color: var(--blue); }
                .adm-card-body { padding: 22px 24px; }

                /* ── Form ── */
                .adm-label {
                    display: block; font-size: .73rem; font-weight: 700;
                    color: var(--text); text-transform: uppercase;
                    letter-spacing: .5px; margin-bottom: 6px;
                }
                .adm-input {
                    width: 100%; border: 1.5px solid var(--border);
                    border-radius: 10px; padding: 10px 14px;
                    font-size: .875rem; font-family: 'Plus Jakarta Sans', sans-serif;
                    color: var(--text); background: #fafbff;
                    transition: border-color .15s, box-shadow .15s; outline: none;
                }
                .adm-input::placeholder { color: #b0b7c3; }
                .adm-input:focus { border-color: var(--blue); box-shadow: 0 0 0 3px rgba(88,101,242,.12); background: #fff; }

                /* ── Buttons ── */
                .adm-btn-orange {
                    display: inline-flex; align-items: center; gap: 7px;
                    background: var(--orange); color: #fff;
                    border: none; border-radius: 10px;
                    padding: 10px 22px; font-size: .875rem; font-weight: 700;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    cursor: pointer; transition: all .18s; white-space: nowrap;
                }
                .adm-btn-orange:hover { background: var(--orange-dark); box-shadow: 0 4px 14px rgba(245,166,35,.4); transform: translateY(-1px); }
                .adm-btn-orange:disabled { opacity: .6; cursor: not-allowed; transform: none; box-shadow: none; }

                .adm-btn-outline {
                    display: inline-flex; align-items: center; gap: 6px;
                    background: var(--white); color: var(--text);
                    border: 1.5px solid var(--border); border-radius: 10px;
                    padding: 9px 16px; font-size: .83rem; font-weight: 600;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    cursor: pointer; transition: all .18s;
                }
                .adm-btn-outline:hover { border-color: var(--blue); color: var(--blue); background: var(--blue-light); }

                .adm-btn-danger {
                    display: inline-flex; align-items: center; gap: 5px;
                    background: var(--danger-bg); color: var(--danger);
                    border: 1.5px solid #fecaca; border-radius: 8px;
                    padding: 6px 12px; font-size: .78rem; font-weight: 600;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    cursor: pointer; transition: all .15s;
                }
                .adm-btn-danger:hover { background: var(--danger); color: #fff; border-color: var(--danger); }

                /* ── Table ── */
                .adm-table { width: 100%; border-collapse: collapse; }
                .adm-table thead tr { background: #f7f8ff; }
                .adm-table th {
                    padding: 11px 16px; font-size: .71rem; font-weight: 700;
                    color: var(--muted); text-transform: uppercase;
                    letter-spacing: .7px; border-bottom: 1px solid var(--border);
                    text-align: left; white-space: nowrap;
                }
                .adm-table td {
                    padding: 13px 16px; font-size: .875rem; color: var(--text);
                    border-bottom: 1px solid #f0f1f8; vertical-align: middle;
                }
                .adm-table tbody tr:last-child td { border-bottom: none; }
                .adm-table tbody tr:hover { background: #fafbff; }

                .adm-num-badge {
                    display: inline-flex; align-items: center; justify-content: center;
                    width: 26px; height: 26px; border-radius: 7px;
                    background: var(--blue-light); color: var(--blue);
                    font-size: .72rem; font-weight: 700;
                }
                .adm-course-ico {
                    width: 36px; height: 36px; border-radius: 9px;
                    background: var(--blue-light);
                    display: flex; align-items: center; justify-content: center;
                    color: var(--blue); font-size: .95rem; flex-shrink: 0;
                }
                .adm-price-inp {
                    width: 88px; border: 1.5px solid var(--border); border-radius: 8px;
                    padding: 6px 9px; font-size: .83rem;
                    font-family: 'DM Mono', monospace; color: var(--text);
                    background: #fafbff; outline: none; transition: border-color .15s;
                }
                .adm-price-inp:focus { border-color: var(--blue); box-shadow: 0 0 0 3px rgba(88,101,242,.1); }

                /* ── Search ── */
                .adm-search-wrap { position: relative; }
                .adm-search-wrap .adm-search-ico {
                    position: absolute; left: 11px; top: 50%;
                    transform: translateY(-50%); color: var(--muted);
                    font-size: .82rem; pointer-events: none;
                }
                .adm-search {
                    border: 1.5px solid var(--border); border-radius: 9px;
                    padding: 7px 12px 7px 30px; font-size: .82rem;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    color: var(--text); background: #fafbff;
                    outline: none; width: 200px; transition: border-color .15s;
                }
                .adm-search:focus { border-color: var(--blue); }

                /* ── Empty ── */
                .adm-empty { text-align: center; padding: 52px 24px; color: var(--muted); }
                .adm-empty i { font-size: 2.6rem; color: #d1d5db; display: block; margin-bottom: 10px; }

                /* ── Toast ── */
                .adm-toast-wrap { position: fixed; top: 20px; right: 24px; z-index: 9999; }
                .adm-toast {
                    display: flex; align-items: center; gap: 10px;
                    padding: 13px 18px; border-radius: 12px; font-size: .875rem; font-weight: 600;
                    min-width: 250px; box-shadow: 0 8px 24px rgba(0,0,0,.12);
                    animation: adm-fadein .25s ease;
                }
                .adm-toast.success { background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; }
                .adm-toast.danger  { background: var(--danger-bg); color: #991b1b; border: 1px solid #fecaca; }
                @keyframes adm-fadein { from { opacity:0; transform:translateX(24px); } to { opacity:1; transform:translateX(0); } }

                /* ── Modal ── */
                .adm-overlay {
                    position: fixed; inset: 0;
                    background: rgba(26,29,59,.42); backdrop-filter: blur(4px);
                    z-index: 999; display: flex; align-items: center; justify-content: center;
                }
                .adm-modal {
                    background: var(--white); border-radius: 18px; padding: 32px;
                    max-width: 400px; width: 90%;
                    box-shadow: 0 24px 60px rgba(0,0,0,.16);
                    animation: adm-pop .2s ease;
                }
                @keyframes adm-pop { from { opacity:0; transform:scale(.93); } to { opacity:1; transform:scale(1); } }
                .adm-modal h4 { font-size: 1.1rem; font-weight: 700; color: var(--text); margin-bottom: 8px; }
                .adm-modal p  { font-size: .875rem; color: var(--muted); margin-bottom: 22px; }

                @media (max-width: 860px) {
                    .adm-sidebar { width: 64px; }
                    .adm-logo p, .adm-nav-section-label,
                    .adm-nav-btn span, .adm-logo h2 span:last-child { display: none; }
                    .adm-logo h2 { font-size: 1.1rem; }
                    .adm-main { margin-left: 64px; }
                    .adm-stats { grid-template-columns: 1fr 1fr; }
                    .adm-body { padding: 18px 16px; }
                }
            `}</style>

            <div className="adm-wrap">

                {/* Sidebar */}
                <aside className="adm-sidebar">
                    <div className="adm-logo">
                        <h2><span>e</span><span>Dex</span></h2>
                        <p>Admin Panel</p>
                    </div>
                    <nav className="adm-nav">
                        <div className="adm-nav-section-label">Main</div>
                        <button className="adm-nav-btn active">
                            <i className="bi bi-grid-1x2-fill" /><span>Dashboard</span>
                        </button>
                        <button className="adm-nav-btn">
                            <i className="bi bi-book-fill" /><span>Courses</span>
                        </button>
                        <button className="adm-nav-btn">
                            <i className="bi bi-people-fill" /><span>Students</span>
                        </button>
                        <button className="adm-nav-btn">
                            <i className="bi bi-bar-chart-fill" /><span>Analytics</span>
                        </button>
                        <div className="adm-nav-section-label">System</div>
                        <button className="adm-nav-btn">
                            <i className="bi bi-gear-fill" /><span>Settings</span>
                        </button>
                    </nav>
                    <div className="adm-sidebar-foot">
                        <button className="adm-nav-btn" onClick={onBack}>
                            <i className="bi bi-box-arrow-left" /><span>Back to Site</span>
                        </button>
                    </div>
                </aside>

                {/* Main content */}
                <div className="adm-main">

                    {/* Topbar */}
                    <div className="adm-topbar">
                        <div>
                            <div className="adm-topbar-title">Admin Dashboard</div>
                            <div className="adm-topbar-sub">Welcome back, Admin</div>
                        </div>
                        <div className="adm-topbar-right">
                            <span className="adm-live-pill">
                                <i className="bi bi-circle-fill" style={{fontSize:'.4rem'}} />Live
                            </span>
                            <button className="adm-btn-outline" onClick={onBack}>
                                <i className="bi bi-house-fill" />Site
                            </button>
                            <div className="adm-avatar">A</div>
                        </div>
                    </div>

                    <div className="adm-body">

                        {/* Stats */}
                        <div className="adm-stats">
                            <div className="adm-stat-card">
                                <div className="adm-stat-icon si-blue"><i className="bi bi-book-fill" /></div>
                                <div>
                                    <div className="adm-stat-num">{(courses || []).length}</div>
                                    <div className="adm-stat-lbl">Total Courses</div>
                                </div>
                            </div>
                            <div className="adm-stat-card">
                                <div className="adm-stat-icon si-orange"><i className="bi bi-cash-stack" /></div>
                                <div>
                                    <div className="adm-stat-num">${totalValue.toLocaleString()}</div>
                                    <div className="adm-stat-lbl">Catalog Value</div>
                                </div>
                            </div>
                            <div className="adm-stat-card">
                                <div className="adm-stat-icon si-green"><i className="bi bi-graph-up-arrow" /></div>
                                <div>
                                    <div className="adm-stat-num">${avgPrice}</div>
                                    <div className="adm-stat-lbl">Average Price</div>
                                </div>
                            </div>
                        </div>

                        {/* Add Course */}
                        <div className="adm-card">
                            <div className="adm-card-head">
                                <h3><i className="bi bi-plus-circle-fill" />Add New Course</h3>
                            </div>
                            <div className="adm-card-body">
                                <form onSubmit={handleAddCourse}>
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label className="adm-label">Course Title *</label>
                                            <input
                                                className="adm-input"
                                                placeholder="e.g. Introduction to React"
                                                value={newCourse.title}
                                                onChange={e => setNewCourse({ ...newCourse, title: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="adm-label">Price (USD) *</label>
                                            <input
                                                className="adm-input"
                                                type="number"
                                                placeholder="e.g. 49"
                                                min="0"
                                                value={newCourse.price}
                                                onChange={e => setNewCourse({ ...newCourse, price: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="col-12">
                                            <label className="adm-label">Description</label>
                                            <input
                                                className="adm-input"
                                                placeholder="Brief course description"
                                                value={newCourse.description}
                                                onChange={e => setNewCourse({ ...newCourse, description: e.target.value })}
                                            />
                                        </div>
                                        <div className="col-md-8">
                                            <label className="adm-label">Image Path</label>
                                            <input
                                                className="adm-input"
                                                placeholder="/images/course1.png"
                                                value={newCourse.image}
                                                onChange={e => setNewCourse({ ...newCourse, image: e.target.value })}
                                            />
                                        </div>
                                        <div className="col-md-4 d-flex align-items-end">
                                            <button className="adm-btn-orange w-100" type="submit" disabled={loading}>
                                                {loading
                                                    ? <><span className="spinner-border spinner-border-sm" />Adding...</>
                                                    : <><i className="bi bi-plus-lg" />Add Course</>
                                                }
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* Manage Courses */}
                        <div className="adm-card">
                            <div className="adm-card-head">
                                <h3><i className="bi bi-table" />Manage Courses</h3>
                                <div style={{display:'flex', alignItems:'center', gap:10}}>
                                    <div className="adm-search-wrap">
                                        <i className="bi bi-search adm-search-ico" />
                                        <input
                                            className="adm-search"
                                            placeholder="Search..."
                                            value={searchTerm}
                                            onChange={e => setSearchTerm(e.target.value)}
                                        />
                                    </div>
                                    <span style={{
                                        fontSize:'.73rem', fontWeight:700,
                                        background:'var(--blue-light)', color:'var(--blue)',
                                        padding:'4px 11px', borderRadius:20
                                    }}>{filteredCourses.length} courses</span>
                                </div>
                            </div>

                            {filteredCourses.length === 0 ? (
                                <div className="adm-empty">
                                    <i className="bi bi-inbox" />
                                    <p style={{fontWeight:600, marginBottom:4, color:'var(--text)'}}>No courses found</p>
                                    <p style={{fontSize:'.83rem'}}>Add a course above to get started.</p>
                                </div>
                            ) : (
                                <div style={{overflowX:'auto'}}>
                                    <table className="adm-table">
                                        <thead>
                                            <tr>
                                                <th>#</th>
                                                <th>Course</th>
                                                <th>Description</th>
                                                <th>Price (USD)</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredCourses.map((course, idx) => (
                                                <tr key={course.id}>
                                                    <td>
                                                        <span className="adm-num-badge">{String(idx+1).padStart(2,'0')}</span>
                                                    </td>
                                                    <td>
                                                        <div style={{display:'flex', alignItems:'center', gap:10}}>
                                                            <div className="adm-course-ico">
                                                                <i className="bi bi-book" />
                                                            </div>
                                                            <span style={{fontWeight:600}}>{course.title}</span>
                                                        </div>
                                                    </td>
                                                    <td style={{color:'var(--muted)', maxWidth:230}}>
                                                        <span style={{
                                                            display:'-webkit-box',
                                                            WebkitLineClamp:1,
                                                            WebkitBoxOrient:'vertical',
                                                            overflow:'hidden'
                                                        }}>{course.description || '—'}</span>
                                                    </td>
                                                    <td>
                                                        <div style={{display:'flex', alignItems:'center', gap:5}}>
                                                            <span style={{color:'var(--muted)', fontWeight:600, fontSize:'.85rem'}}>$</span>
                                                            <input
                                                                className="adm-price-inp"
                                                                type="number"
                                                                defaultValue={course.price}
                                                                min="0"
                                                                onBlur={e => handleUpdatePrice(course.id, e.target.value)}
                                                            />
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <button
                                                            className="adm-btn-danger"
                                                            onClick={() => setDeleteConfirm(course)}
                                                        >
                                                            <i className="bi bi-trash3-fill" />Delete
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </div>

            {/* Toast */}
            {toast && (
                <div className="adm-toast-wrap">
                    <div className={`adm-toast ${toast.type}`}>
                        <i className={`bi ${toast.type === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-circle-fill'}`} />
                        {toast.message}
                    </div>
                </div>
            )}

            {/* Delete Modal */}
            {deleteConfirm && (
                <div className="adm-overlay" onClick={() => setDeleteConfirm(null)}>
                    <div className="adm-modal" onClick={e => e.stopPropagation()}>
                        <div style={{
                            width:52, height:52, borderRadius:13, background:'var(--danger-bg)',
                            display:'flex', alignItems:'center', justifyContent:'center',
                            color:'var(--danger)', fontSize:'1.4rem', marginBottom:18
                        }}>
                            <i className="bi bi-trash3-fill" />
                        </div>
                        <h4>Delete Course?</h4>
                        <p>Are you sure you want to delete <strong>"{deleteConfirm.title}"</strong>? This cannot be undone.</p>
                        <div style={{display:'flex', gap:10}}>
                            <button className="adm-btn-outline" style={{flex:1, justifyContent:'center'}} onClick={() => setDeleteConfirm(null)}>
                                Cancel
                            </button>
                            <button
                                className="adm-btn-orange"
                                style={{flex:1, background:'var(--danger)', justifyContent:'center'}}
                                onClick={() => handleDeleteCourse(deleteConfirm.id)}
                            >
                                <i className="bi bi-trash3" />Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default AdminDashboard;