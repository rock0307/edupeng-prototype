// ==========================================
// 📁 auth_db.js (認証・Firestore DB・APIキー管理モジュール)
// ==========================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { 
    getAuth, 
    signInWithEmailAndPassword, 
    createUserWithEmailAndPassword, 
    signOut, 
    onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { 
    getFirestore, 
    doc, 
    setDoc, 
    getDoc, 
    collection, 
    query, 
    limit, 
    getDocs, 
    deleteDoc 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA7v4V_jMb3x996QdHW7EL2DcZsB8FoiZw",
  authDomain: "my-language-site.firebaseapp.com",
  databaseURL: "https://my-language-site-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "my-language-site",
  storageBucket: "my-language-site.firebasestorage.app",
  messagingSenderId: "550541389936",
  appId: "1:550541389936:web:8b0f38c9312d2b6b7bc4b5",
  measurementId: "G-X1RLXJ8H7R"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export const db = getFirestore(app);

// ==========================================
// 1. ログイン及び新規登録処理 (handleAuthSubmit)
// ==========================================
window.handleAuthSubmit = async function(event) {
    event.preventDefault();
    const email = document.getElementById('authEmail').value.trim();
    const password = document.getElementById('authPassword').value;
    const name = document.getElementById('authName').value.trim();
    const mode = window.authMode; // 'login' または 'signup'

    try {
        if (mode === 'signup') {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            
            // 新規ユーザーの初期データをFirestoreに作成（geminiApiKeyフィールドを含む）
            const newUserData = {
                uid: user.uid,
                email: email,
                name: name,
                role: email === 'leegieun2525@gmail.com' ? 'admin' : 'user',
                geminiApiKey: "",
                history: {},
                testCounts: { numbers: 0, dates: 0, times: 0 },
                completedUnits: [],
                dailyGoals: { numbers: 5, dates: 5, times: 5 },
                userDecks: {},
                lastLogin: Date.now()
            };
            
            await setDoc(doc(db, "users", user.uid), newUserData);
            if (window.customAlert) {
                window.customAlert("🎉 会員登録が完了しました！");
            } else {
                alert("会員登録が完了しました。");
            }
        } else {
            await signInWithEmailAndPassword(auth, email, password);
        }
        
        if (window.closeAuthModal) window.closeAuthModal();
    } catch (error) {
        console.error("Auth Error:", error);
        const msg = "認証エラーが発生しました: " + error.message;
        if (window.customAlert) window.customAlert(msg);
        else alert(msg);
    }
};

// ==========================================
// 2. ログアウト処理 (handleLogout)
// ==========================================
window.handleLogout = async function() {
    try {
        await signOut(auth);
        
        // ローカル状態およびAPIキーの初期化
        window.currentUser = null;
        window.userDecks = {};
        window.completedUnits = new Set();
        window.GEMINI_API_KEY = "";
        
        // UI更新
        document.getElementById('loggedOutUI').style.display = 'flex';
        document.getElementById('loggedInUI').style.display = 'none';
        document.querySelectorAll('.admin-only').forEach(el => el.style.display = 'none');

        if (window.activeTab !== 'dashboard' && window.nav) {
            window.nav('dashboard');
        }
        if (window.initApp) window.initApp();
        
        if (window.customAlert) window.customAlert("ログアウトしました。");
        else alert("ログアウトしました。");
    } catch (error) {
        console.error("Logout Error:", error);
        alert("ログアウト中にエラーが発生しました。");
    }
};

// ==========================================
// 3. 学習データ全体の保存 (saveUserData)
// ==========================================
window.saveUserData = async function() {
    if (!window.currentUser || !auth.currentUser) return;
    
    window.currentUser.userDecks = window.userDecks;
    window.currentUser.completedUnits = Array.from(window.completedUnits);
    window.currentUser.geminiApiKey = window.GEMINI_API_KEY || "";
    window.currentUser.lastLogin = Date.now();
    
    try {
        await setDoc(doc(db, "users", auth.currentUser.uid), window.currentUser, { merge: true });
    } catch (error) {
        console.error("Save Data Error:", error);
    }
};

// ==========================================
// 4. ユーザー個人のGemini APIキー保存 (saveUserApiKey)
// ==========================================
window.saveUserApiKey = async function(newApiKey) {
    if (!window.currentUser || !auth.currentUser) {
        if (window.customAlert) window.customAlert("🔑 APIキーを保存するにはログインが必要です。");
        return false;
    }

    const trimmedKey = (newApiKey || "").trim();
    window.GEMINI_API_KEY = trimmedKey;
    window.currentUser.geminiApiKey = trimmedKey;

    try {
        await setDoc(doc(db, "users", auth.currentUser.uid), {
            geminiApiKey: trimmedKey
        }, { merge: true });
        return true;
    } catch (error) {
        console.error("Save API Key Error:", error);
        return false;
    }
};

// ==========================================
// 5. 認証状態監視 & データ読み込み (onAuthStateChanged)
// ==========================================
onAuthStateChanged(auth, async (user) => {
    if (user) {
        try {
            const docRef = doc(db, "users", user.uid);
            const docSnap = await getDoc(docRef);
            
            if (docSnap.exists()) {
                window.currentUser = docSnap.data();
                window.userDecks = window.currentUser.userDecks || {};
                if (window.ensureDefaultDeck) window.ensureDefaultDeck();
                window.completedUnits = new Set(window.currentUser.completedUnits || []);
                
                // DBに保存されている個人のGemini APIキーを復元
                window.GEMINI_API_KEY = window.currentUser.geminiApiKey || "";
                
                // ヘッダーUIの更新
                document.getElementById('loggedOutUI').style.display = 'none';
                document.getElementById('loggedInUI').style.display = 'flex';
                document.getElementById('userName').innerText = window.currentUser.name || 'User';
                document.getElementById('userIdDisplay').innerText = window.currentUser.email;
                document.getElementById('userBadge').innerText = (window.currentUser.name || 'U').charAt(0).toUpperCase();

                // 管理者メニューの表示制御
                if (window.currentUser.role === 'admin' || user.email === 'leegieun2525@gmail.com') {
                    document.querySelectorAll('.admin-only').forEach(el => el.style.display = 'flex');
                } else {
                    document.querySelectorAll('.admin-only').forEach(el => el.style.display = 'none');
                }

                if (window.initApp) window.initApp();
            }
        } catch (error) {
            console.error("データ読み込み失敗:", error);
        }
    } else {
        // 未ログイン状態
        window.currentUser = null;
        window.userDecks = {};
        window.completedUnits = new Set();
        window.GEMINI_API_KEY = "";
        
        document.getElementById('loggedOutUI').style.display = 'flex';
        document.getElementById('loggedInUI').style.display = 'none';
        document.querySelectorAll('.admin-only').forEach(el => el.style.display = 'none');
        
        if (window.initApp) window.initApp();
    }
});

// ==========================================
// 6. 管理者パネル用データ取得・削除機能
// ==========================================
window.renderAdminPanel = async function() {
    const tbody = document.getElementById('adminUsersTable');
    if (!tbody) return;
    
    const headerHtml = `<tr><th>ID</th><th>名前</th><th>学習ユニット</th><th>テスト(数字/日付/時間)</th><th>API設定</th><th style="width: 160px;">管理</th></tr>`;
    tbody.innerHTML = headerHtml + `<tr><td colspan="6" style="text-align:center; padding: 20px;">データを読み込み中...</td></tr>`;

    try {
        const q = query(collection(db, "users"), limit(50));
        const querySnapshot = await getDocs(q);
        let html = headerHtml;
        
        window.usersDbCache = {};
        querySnapshot.forEach((docSnap) => {
            const u = docSnap.data();
            window.usersDbCache[u.uid] = u;
            const unitsCount = (u.completedUnits || []).length;
            const tc = u.testCounts || { numbers: 0, dates: 0, times: 0 };
            const hasApiKey = u.geminiApiKey && u.geminiApiKey.trim() !== "" ? "✅ 済" : "未設定";
            
            let topikSummary = '<span style="color:var(--text-muted)">なし</span>';
            if (u.history) {
                let topikScores = [];
                Object.keys(u.history).sort().forEach(date => {
                    u.history[date].forEach(r => {
                        if (r.type && r.type.startsWith('topik')) {
                            topikScores.push(`${r.score}/${r.total}`);
                        }
                    });
                });
                if (topikScores.length > 0) {
                    topikSummary = topikScores.slice(-2).join(', ');
                }
            }

            const escape = window.escapeHTML || ((s) => s);
            html += `<tr>
                <td>${escape(u.email ? u.email.split('@')[0] : 'Unknown')}</td>
                <td>${escape(u.name || '-')}</td>
                <td>${unitsCount}個 完了</td>
                <td style="font-size: 0.95rem;">
                    ${tc.numbers} / ${tc.dates} / ${tc.times} <br>
                    <small style="color:var(--primary); font-weight:bold;">TOPIK: ${topikSummary}</small>
                </td>
                <td style="font-size: 0.9rem;">${hasApiKey}</td>
                <td style="white-space: nowrap;">
                    <button class="btn-control" style="padding:4px 8px; font-size:0.8rem;" onclick="openAdminUserModal('${u.uid}')">詳細</button>
                    ${u.role !== 'admin' ? `<button class="btn-logout" style="padding:4px 8px; font-size:0.8rem; margin-left:4px;" onclick="deleteUser('${u.uid}')">削除</button>` : ''}
                </td>
            </tr>`;
        });
        tbody.innerHTML = html;
    } catch (e) {
        console.error(e);
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:red; padding: 20px;">権限がないか、データを読み込めませんでした。</td></tr>`;
    }
};

window.deleteUser = async function(uid) {
    const u = window.usersDbCache[uid];
    if (!u) return;
    
    if (u.role === 'admin') {
        if (window.customAlert) window.customAlert("管理者アカウントは削除できません。");
        return;
    }
    
    if (confirm(`[${u.email}] ユーザーの全学習データを削除(初期化)しますか？`)) {
        try {
            await deleteDoc(doc(db, "users", uid));
            if (window.customAlert) window.customAlert("✅ ユーザーの学習データが初期化されました。");
            window.renderAdminPanel();
        } catch (e) {
            if (window.customAlert) window.customAlert("❌ 削除失敗: 権限がありません。");
        }
    }
};
