// System initialization function
function initializeSystem() {
    if (!confirm('This will initialize the system with default data. Continue?')) {
        return;
    }

    // Create default ministries
    const defaultMinistries = {
        calvary: {
            id: 'calvary',
            name: 'Calvary Ministry',
            leader: null,
            members: [],
            finances: { balance: 0, income: 0, expenses: 0 },
            announcements: [],
            events: [],
            attendance: [],
            prayerRequests: [],
            notifications: []
        },
        revelation: {
            id: 'revelation',
            name: 'Revelation of Love Ministry',
            leader: null,
            members: [],
            finances: { balance: 0, income: 0, expenses: 0 },
            announcements: [],
            events: [],
            attendance: [],
            prayerRequests: [],
            notifications: []
        },
        heavenly: {
            id: 'heavenly',
            name: 'Heavenly Voyagers Ministry',
            leader: null,
            members: [],
            finances: { balance: 0, income: 0, expenses: 0 },
            announcements: [],
            events: [],
            attendance: [],
            prayerRequests: [],
            notifications: []
        }
    };

    // Create default class groups
    const defaultClasses = {
        '/25': {
            id: '/25',
            name: 'Class /25',
            rep: null,
            members: [],
            finances: { balance: 0, income: 0, expenses: 0 },
            announcements: [],
            events: []
        },
        '/25': {
            id: '/25',
            name:'/25 Sabbath School Class',
            rep: null,
            members: [],
            finances: { balance: 0, income: 0, expenses: 0 },
            announcements: [],
            events: []
        },
        '/24': {
            id: '/24',
            name: '/23 Sabbath School Class',
            rep: null,
            members: [],
            finances: { balance: 0, income: 0, expenses: 0 },
            announcements: [],
            events: []
        },
        '/23': {
            id: '/23',
            name: '/23 Sabbath School Class',
            rep: null,
            members: [],
            finances: { balance: 0, income: 0, expenses: 0 },
            announcements: [],
            events: []
        }
        '/22': {
            id: '/22',
            name: '/22 Sabbath School Class',
            rep: null,
            members: [],
            finances: { balance: 0, income: 0, expenses: 0 },
            announcements: [],
            events: []
        }
    };

    // Create default admin user
    const defaultAdmin = {
        id: 'ADM-000001-SYS',
        type: 'admin',
        name: 'System Administrator',
        username: 'admin',
        email: 'admin@egerton-sda.org',
        phone: '+254 712 345 678',
        password: 'admin123', // Should be changed on first login
        permissions: {
            view: true,
            edit: true,
            create: true,
            delete: true,
            approve: true,
            reports: true
        },
        status: 'active',
        createdAt: new Date().toISOString(),
        lastLogin: null
    };

    // Save all data
    localStorage.setItem('ministry_data', JSON.stringify(defaultMinistries));
    localStorage.setItem('class_data', JSON.stringify(defaultClasses));
    
    const users = [defaultAdmin];
    localStorage.setItem('church_users', JSON.stringify(users));

    showMessage('System initialized successfully! Default admin: admin / admin123', 'success');
    
    // Auto-login as admin
    const sessionUser = {
        id: defaultAdmin.id,
        username: defaultAdmin.username,
        name: defaultAdmin.name,
        email: defaultAdmin.email,
        phone: defaultAdmin.phone,
        type: defaultAdmin.type,
        permissions: defaultAdmin.permissions,
        loginTime: new Date().toISOString()
    };
    
    localStorage.setItem('currentUser', JSON.stringify(sessionUser));
    window.location.href = 'treasurer_dashboard.html';
}