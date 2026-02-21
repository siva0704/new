export const DEMO_DATA = {
    users: [
        {
            id: 'u1',
            name: 'Sarah Connor',
            email: 'sarah@nexus.corp',
            password: 'admin',
            role: 'founder',
            title: 'CEO & Founder',
            avatar: 'Sarah',
            status: 'online'
        },
        {
            id: 'u2',
            name: 'Mike Ross',
            email: 'mike@nexus.corp',
            password: 'user',
            role: 'co-founder',
            title: 'CTO',
            avatar: 'Mike',
            status: 'busy'
        },
        {
            id: 'u3',
            name: 'Alex Murphy',
            email: 'alex@nexus.corp',
            password: 'user',
            role: 'employee',
            title: 'Lead Engineer',
            avatar: 'Alex',
            status: 'away'
        },
        {
            id: 'u4',
            name: 'Jessica Jones',
            email: 'jess@nexus.corp',
            password: 'user',
            role: 'intern',
            title: 'Design Intern',
            avatar: 'Jessica',
            status: 'online'
        }
    ],
    documents: [
        { id: 'd1', name: 'Nexus_Protocol_v1.pdf', type: 'pdf', category: 'CONTRACTS', size: '4.2 MB', date: '2026-02-19', uploadedBy: 'Sarah Connor', urgency: true },
        { id: 'd2', name: 'Q1_Financial_Forecast.xlsx', type: 'sheet', category: 'REPORTS', size: '1.5 MB', date: '2026-02-18', uploadedBy: 'Mike Ross', urgency: false },
        { id: 'd3', name: 'System_Architecture.docx', type: 'doc', category: 'BRIEFS', size: '3.1 MB', date: '2026-02-15', uploadedBy: 'Alex Murphy', urgency: false },
        { id: 'd4', name: 'Brand_Assets_Pack.zip', type: 'image', category: 'MEDIA', size: '45 MB', date: '2026-02-10', uploadedBy: 'Jessica Jones', urgency: false },
        { id: 'd5', name: 'Investor_Deck_Final.key', type: 'doc', category: 'PROPOSALS', size: '12 MB', date: '2026-02-05', uploadedBy: 'Sarah Connor', urgency: true },
    ],
    threads: [
        {
            id: 't1',
            name: 'Core Leadership',
            participants: ['u1', 'u2'],
            unreadCount: { 'u1': 0, 'u2': 2, 'u3': 5, 'u4': 0 },
            lastMessage: { text: 'Deployment scheduled for tonight.', sender: 'Mike Ross', time: '10:45 AM' },
            messages: [
                { id: 'm1', text: 'Status report on the new build?', senderId: 'u1', time: '10:30 AM' },
                { id: 'm2', text: 'All systems operational. Deploying to staging now.', senderId: 'u2', time: '10:32 AM' },
                { id: 'm3', text: 'Great. Keep me posted.', senderId: 'u1', time: '10:33 AM' },
                { id: 'm4', text: 'Will do.', senderId: 'u2', time: '10:33 AM' },
                { id: 'm5', text: 'Deployment scheduled for tonight.', senderId: 'u2', time: '10:45 AM' },
            ]
        },
        {
            id: 't2',
            name: 'Design Team',
            participants: ['u1', 'u4'],
            unreadCount: { 'u1': 2, 'u4': 0 },
            lastMessage: { text: 'New mockups are ready for review.', sender: 'Jessica Jones', time: 'Yesterday' },
            messages: [
                { id: 'm1', text: 'Can you update the dashboard icons?', senderId: 'u1', time: 'Yesterday 9:00 AM' },
                { id: 'm2', text: 'Sure, working on it now.', senderId: 'u4', time: 'Yesterday 9:15 AM' },
                { id: 'm3', text: 'New mockups are ready for review.', senderId: 'u4', time: 'Yesterday 4:00 PM' },
            ]
        }
    ],
    activity: [
        { id: 'a1', type: 'upload', user: 'Sarah Connor', detail: 'uploaded Nexus_Protocol_v1.pdf', time: '2 hrs ago' },
        { id: 'a2', type: 'login', user: 'Mike Ross', detail: 'accessed system from IP 192.168.1.4', time: '3 hrs ago' },
        { id: 'a3', type: 'edit', user: 'Jessica Jones', detail: 'modified Brand_Guidelines', time: '5 hrs ago' },
    ]
};
