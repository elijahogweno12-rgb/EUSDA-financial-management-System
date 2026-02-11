// data_manager.js
class ChurchDataManager {
    static getMembers() {
        return JSON.parse(localStorage.getItem('church_members') || '[]');
    }
    
    static saveMember(member) {
        const members = this.getMembers();
        const index = members.findIndex(m => m.memberId === member.memberId);
        
        if (index === -1) {
            members.push(member);
        } else {
            members[index] = member;
        }
        
        localStorage.setItem('church_members', JSON.stringify(members));
    }
    
    static getMemberById(memberId) {
        const members = this.getMembers();
        return members.find(m => m.memberId === memberId);
    }
    
    static getMemberByEmail(email) {
        const members = this.getMembers();
        return members.find(m => m.email.toLowerCase() === email.toLowerCase());
    }
    
    static getMemberByUsername(username) {
        const members = this.getMembers();
        return members.find(m => m.username && m.username.toLowerCase() === username.toLowerCase());
    }
    
    static getContributions(memberId) {
        return JSON.parse(localStorage.getItem(`contributions_${memberId}`) || '[]');
    }
    
    static saveContribution(memberId, contribution) {
        const contributions = this.getContributions(memberId);
        contributions.push(contribution);
        localStorage.setItem(`contributions_${memberId}`, JSON.stringify(contributions));
    }
    
    static validateCredentials(identifier, password, userType = 'member') {
        const members = this.getMembers();
        
        if (userType === 'member') {
            return members.find(m => 
                (m.memberId === identifier || m.username === identifier) && 
                m.password === password
            );
        } else if (userType === 'treasurer') {
            // Handle treasurer validation
            return null; // Add treasurer validation logic
        }
        
        return null;
    }
    
    static resetPassword(memberId, newPassword) {
        const members = this.getMembers();
        const memberIndex = members.findIndex(m => m.memberId === memberId);
        
        if (memberIndex !== -1) {
            members[memberIndex].password = newPassword;
            members[memberIndex].lastPasswordChange = new Date().toISOString();
            localStorage.setItem('church_members', JSON.stringify(members));
            return true;
        }
        
        return false;
    }
}