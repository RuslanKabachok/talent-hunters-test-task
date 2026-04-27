function RoleSwitcher({ role, onRoleChange }) {
    return (
        <div className="role-switcher">
            <span>Роль:</span>
            <button
                className={role === 'user' ? 'active' : ''}
                onClick={() => onRoleChange('user')}
            >
                👤 User
            </button>
            <button
                className={role === 'manager' ? 'active' : ''}
                onClick={() => onRoleChange('manager')}
            >
                🗂️ Manager
            </button>
        </div>
    );
}

export default RoleSwitcher;