import React from 'react';
import ProfileCard from './ProfileCard';

function App() {
    // ✅ ข้อมูลโปรไฟล์ตัวอย่าง (เพิ่ม fields สำหรับ Challenge)
    const sampleProfile = {
        name: "ฐิติภัทร์ ชุ่มมา",
        studentId: "6753210053-4",
        major: "วิศวกรรมซอฟต์แวร์",
        year: 2,
        age: 20,
        gpa: 3.25,
        email: "Thitipat_ch67@live.rmutl.ac.th",
        hobbies: [
            "เขียนโค้ด",
            "เล่นเกม",
            "ดูหนัง",
            "ฟังเพลง",
            "อ่านหนังสือ"
        ],
        skills: [
            "JavaScript",
            "React.js",
            "HTML/CSS",
            "Python",
            "Git",
            "Node.js"
        ],

        // 🌐 ส่วนที่เพิ่ม: โซเชียลมีเดีย (เชื่อมกับ CSS .social-links)
        socials: {
            twitter: "https://twitter.com/",
            github: "https://github.com/thitipat0",
            instagram: "https://instagram.com/",
            facebook: "https://facebook.com/"
        },

        // 🏆 ส่วนที่เพิ่ม: ความสำเร็จ / เหรียญรางวัล
        badges: [
            { type: "gold", text: "Dean’s List 2024" },
            { type: "silver", text: "Best Frontend Developer" },
            { type: "bronze", text: "Volunteer 100 Hrs" }
        ]
    };

    return (
        <div
            style={{
                minHeight: '100vh',
                background: 'linear-gradient(45deg, #f0f2f5 0%, #e8eaf6 100%)',
                padding: '20px',
            }}
        >
            {/* ส่วนหัว */}
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <h1
                    style={{
                        color: '#333',
                        fontSize: '32px',
                        margin: '20px 0',
                        fontWeight: 'bold'
                    }}
                >
                    🎓 Personal Profile Card
                </h1>
                <p style={{ color: '#666', fontSize: '16px' }}>
                    Lab 3.1 - ทำความรู้จักกับ React.js และ JSX
                </p>
                <p style={{ color: '#888', fontSize: '14px', marginTop: '5px' }}>
                    Challenge: เพิ่มปุ่มเปลี่ยนโหมด, ลิงก์โซเชียล, แอนิเมชัน, เหรียญรางวัล และโหมดมืด
                </p>
            </div>

            {/* แสดงโปรไฟล์ */}
            <ProfileCard profile={sampleProfile} />
        </div>
    );
}

export default App;