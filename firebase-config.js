// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA6E3oBpuT95Xk5UREJWu2cTNdZt3UcBMU",
  authDomain: "droid-box-premium.firebaseapp.com",
  projectId: "droid-box-premium",
  storageBucket: "droid-box-premium.firebasestorage.app",
  messagingSenderId: "512208348912",
  appId: "1:512208348912:web:60b2bfe864944166b30435"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const database = firebase.database();

// Auth state observer
auth.onAuthStateChanged((user) => {
    const currentPage = window.location.pathname.split('/').pop();
    const publicPages = ['login.html', 'register.html'];
    
    if (!user && !publicPages.includes(currentPage) && currentPage !== '') {
        window.location.href = 'login.html';
    }
});

// Utility functions
async function updateUserStatus(userId, status) {
    if (!userId) return;
    try {
        await database.ref(`users/${userId}`).update({
            status: status,
            lastSeen: firebase.database.ServerValue.TIMESTAMP
        });
    } catch (error) {
        console.error('Error updating status:', error);
    }
}

// Handle page visibility for status
document.addEventListener('visibilitychange', () => {
    const user = auth.currentUser;
    if (user) {
        if (document.hidden) {
            updateUserStatus(user.uid, 'away');
        } else {
            updateUserStatus(user.uid, 'online');
        }
    }
});

window.addEventListener('beforeunload', () => {
    const user = auth.currentUser;
    if (user) {
        updateUserStatus(user.uid, 'offline');
    }
});