import React, { useEffect, useMemo, useState } from 'react';
import './ProfileCard.css';

function ProfileCard({ profile }) {
    // ===== Utils =====================================================
    const getInitials = (name = '') =>
        name.split(' ').filter(Boolean).map(n => n[0]).join('').toUpperCase();

    // ===== Theme Toggle ==============================================
    const [isDark, setIsDark] = useState(() => {
        const saved = localStorage.getItem('profile_theme');
        return saved ? saved === 'dark' : false;
    });
    useEffect(() => {
        document.documentElement.classList.toggle('dark', isDark);
        localStorage.setItem('profile_theme', isDark ? 'dark' : 'light');
    }, [isDark]);
    const themeLabel = isDark ? 'Light' : 'Dark';
    const themeIcon = isDark ? '☀️' : '🌙';

    // ===== Challenge 3: Interactive states ===========================
    const [viewCount, setViewCount] = useState(0);
    const [favoriteHobbies, setFavoriteHobbies] = useState([]);
    const [showContactForm, setShowContactForm] = useState(false);
    const [contact, setContact] = useState({ name: '', email: '', message: '' });
    const [sent, setSent] = useState(false);

    // ===== Handlers ==================================================
    // คลิกการ์ด → เพิ่ม view (ยกเว้นคลิกปุ่ม/ลิงก์/ฟอร์ม)
    const handleCardClick = (e) => {
        const interactive = e.target.closest('button, a, input, textarea, select, label, form');
        if (interactive) return;
        setViewCount(v => v + 1);
    };

    const toggleFavoriteHobby = (hobby) => {
        setFavoriteHobbies((prev) =>
            prev.includes(hobby) ? prev.filter(h => h !== hobby) : [...prev, hobby]
        );
    };

    const handleSkillClick = (skill) => {
        alert(`${profile?.name || 'นักศึกษา'} มีความเชี่ยวชาญใน ${skill}!`);
    };

    // Contact form
    const openContactForm = () => setShowContactForm(true);
    const closeContactForm = () => {
        setShowContactForm(false);
        setSent(false);
    };
    const handleContactChange = (e) => {
        const { name, value } = e.target;
        setContact((c) => ({ ...c, [name]: value }));
    };
    const handleContactSubmit = (e) => {
        e.preventDefault();
        if (!contact.name || !contact.email || !contact.message) return;
        setSent(true); // demo only
    };

    // ===== Data & Computed ==========================================
    const gpaNum = Number(profile?.gpa);
    const gpaLabel = Number.isFinite(gpaNum) ? gpaNum.toFixed(2) : '-';

    const avatarClass = useMemo(
        () => (gpaNum >= 3.5 ? 'profile-avatar pulse' : 'profile-avatar'),
        [gpaNum]
    );

    const socials = profile?.socials || {};
    const socialItems = [
        { key: 'twitter', label: 'Twitter/X', icon: '🐦', className: 'twitter' },
        { key: 'github', label: 'GitHub', icon: '💻', className: 'github' },
        { key: 'instagram', label: 'Instagram', icon: '📸', className: 'instagram' },
        { key: 'facebook', label: 'Facebook', icon: '📘', className: 'facebook' },
    ].filter(s => Boolean(socials[s.key]));

    const hobbies = profile?.hobbies || [];
    const skills = profile?.skills || [];
    const baseBadges = profile?.badges || [];

    // เพิ่ม Dynamic badges ตามเงื่อนไข
    const dynamicBadges = [...baseBadges];
    if (gpaNum >= 3.5) dynamicBadges.push({ text: '🌟 เกียรตินิยม', type: 'gold' });
    if (skills.length >= 5) dynamicBadges.push({ text: '💪 Multi-skilled', type: 'silver' });

    // ===== Render ====================================================
    return (
        <div className="profile-card" onClick={handleCardClick}>
            {/* Theme toggle */}
            <button
                type="button"
                className="theme-toggle"
                onClick={() => setIsDark(v => !v)}
                aria-label="Toggle theme"
                title="Toggle theme"
            >
                <span className="icon">{themeIcon}</span>{themeLabel}
            </button>

            {/* Header */}
            <div className="profile-header">
                <div className={avatarClass}>{getInitials(profile?.name)}</div>
                <h1 className="profile-name">{profile?.name}</h1>
                <div className="student-id">{profile?.studentId}</div>

                <div className="view-count" title="จำนวนครั้งที่คลิกการ์ด">👁️ {viewCount}</div>

                {socialItems.length > 0 && (
                    <div className="social-links" aria-label="social links">
                        {socialItems.map(s => (
                            <a
                                key={s.key}
                                className={s.className}
                                href={socials[s.key]}
                                target="_blank"
                                rel="noreferrer"
                                title={s.label}
                                aria-label={s.label}
                            >
                                {s.icon}
                            </a>
                        ))}
                    </div>
                )}
            </div>

            {/* Basic Info */}
            <div className="profile-info">
                <div className="info-item"><div className="info-label">สาขา</div><div className="info-value">{profile?.major}</div></div>
                <div className="info-item"><div className="info-label">ชั้นปี</div><div className="info-value">{profile?.year}</div></div>
                <div className="info-item"><div className="info-label">อายุ</div><div className="info-value">{profile?.age} ปี</div></div>
                <div className="info-item"><div className="info-label">เกรด</div><div className="info-value">{gpaLabel}{gpaNum >= 3.5 && ' 🌟'}</div></div>
            </div>

            {/* Hobbies */}
            <div className="profile-section">
                <h3>🎯 งานอดิเรก</h3>
                <ul className="hobbies-list">
                    {hobbies.map((hobby, index) => {
                        const isFav = favoriteHobbies.includes(hobby);
                        return (
                            <li
                                key={index}
                                className={`hobby-item ${isFav ? 'favorite' : ''}`}
                                onClick={() => toggleFavoriteHobby(hobby)}
                                title={isFav ? 'คลิกเพื่อเอาออกจาก Favorite' : 'คลิกเพื่อเพิ่มเป็น Favorite'}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && toggleFavoriteHobby(hobby)}
                            >
                                {isFav ? '⭐ ' : ''}{hobby}
                            </li>
                        );
                    })}
                </ul>
            </div>

            {/* Skills */}
            <div className="profile-section">
                <h3>💻 ทักษะ</h3>
                <div className="skills">
                    {skills.map((skill, index) => (
                        <div
                            key={index}
                            className="skill-tag"
                            onClick={() => handleSkillClick(skill)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSkillClick(skill)}
                        >
                            {skill}
                        </div>
                    ))}
                </div>
            </div>

            {/* Achievements */}
            {dynamicBadges.length > 0 && (
                <div className="profile-section">
                    <h3>🏆 ความสำเร็จ</h3>
                    <div className="badges">
                        {dynamicBadges.map((b, i) => (
                            <span key={i} className={`badge ${b.type || ''}`}>
                                <span className="medal">★</span>{b.text}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Contact */}
            <button type="button" className="contact-button" onClick={openContactForm}>
                📧 ติดต่อ {profile?.name}
            </button>

            {/* Modal Contact Form */}
            {showContactForm && (
                <>
                    <div
                        className="modal-backdrop"
                        onClick={(e) => { e.stopPropagation(); closeContactForm(); }}
                    />
                    <div
                        className="contact-modal"
                        role="dialog"
                        aria-modal="true"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="contact-card" onClick={(e) => e.stopPropagation()}>
                            <button type="button" className="modal-close" onClick={closeContactForm} aria-label="close">✕</button>
                            <h3 className="modal-title">ติดต่อ {profile?.name}</h3>

                            {!sent ? (
                                <form className="contact-form" onSubmit={handleContactSubmit}>
                                    <label>
                                        ชื่อของคุณ
                                        <input
                                            name="name"
                                            type="text"
                                            value={contact.name}
                                            onChange={handleContactChange}
                                            required
                                        />
                                    </label>
                                    <label>
                                        อีเมลของคุณ
                                        <input
                                            name="email"
                                            type="email"
                                            value={contact.email}
                                            onChange={handleContactChange}
                                            required
                                        />
                                    </label>

                                    <label className="full">
                                        ข้อความ
                                        <textarea
                                            name="message"
                                            rows="5"
                                            value={contact.message}
                                            onChange={handleContactChange}
                                            required
                                        />
                                    </label>

                                    <div className="modal-actions full">
                                        <button type="button" onClick={closeContactForm}>ยกเลิก</button>
                                        <button type="submit" className="primary">ส่งข้อความ</button>
                                    </div>
                                </form>
                            ) : (
                                <div className="contact-sent">
                                    ✅ ส่งข้อความเรียบร้อยแล้ว ขอบคุณครับ!
                                    <div className="modal-actions">
                                        <button type="button" className="primary" onClick={closeContactForm}>ปิด</button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

export default ProfileCard;