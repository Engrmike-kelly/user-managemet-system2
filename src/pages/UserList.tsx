import { useEffect } from 'react';
import { Link } from 'react-router-dom'; 
import { fetchUsers, deleteUser } from '../store/userSlice'; 
import UserCard from '../components/UserCard';
import { useAppDispatch, useAppSelector } from '../store/hooks';

const UserList: React.FC = () => {
    const dispatch = useAppDispatch(); 
    const { users, loading } = useAppSelector((state) => state.user); 

    useEffect(() => {
        if (users.length === 0) {
            dispatch(fetchUsers());
        }
    }, [dispatch, users.length]); 

    // Soft, relaxing nature-inspired color palettes for cards
    const colors = [
        { primary: '#708090', light: '#f4f6f7', gradient: 'linear-gradient(135deg, #a3b18a, #588157)' }, // Sage & Moss
        { primary: '#6b8e23', light: '#f5f7f2', gradient: 'linear-gradient(135deg, #93a8ac, #4c5c68)' }, // Cool Slate & Slate Blue
        { primary: '#a0afb7', light: '#f0f4f5', gradient: 'linear-gradient(135deg, #e3d5ca, #d5bdaf)' }, // Warm Sand & Taupe
        { primary: '#8da9c4', light: '#eef4f8', gradient: 'linear-gradient(135deg, #b5c99a, #869d7a)' }, // Soft Olive Leaf
        { primary: '#9e2a2b', light: '#fffcf2', gradient: 'linear-gradient(135deg, #c5dad1, #bac7be)' }, // Eucalyptus Mist
        { primary: '#bc6c25', light: '#fdfaf6', gradient: 'linear-gradient(135deg, #dfd7c3, #c9bbc8)' }, // Muted Lavender Ash
    ];

    const pageContainerStyle = {
        backgroundColor: '#f4f6f6', // Soft, cool grey-green tint
        minHeight: '100vh',
        padding: '40px 20px',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    };

    const contentWrapperStyle = {
        maxWidth: '1440px', 
        margin: '0 auto',
    };

    const headerStyle = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '32px',
        borderBottom: '2px solid #e1e6e6', // Softened border
        paddingBottom: '20px',
    };

    const gridStyle = {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', 
        gap: '24px',
        width: '100%',
    };

    const actionButtonStyle = {
        padding: '8px 12px',
        fontSize: '13px',
        fontWeight: '600',
        borderRadius: '8px',
        border: '1px solid #dcdfdc',
        backgroundColor: '#ffffff',
        color: '#5c675c', // Muted earthy grey-green text
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        transition: 'all 0.25s ease',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.02)',
    };

    if (loading) {
        return (
            <div style={pageContainerStyle}>
                <div style={contentWrapperStyle}>
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px', flexDirection: 'column', gap: '16px' }}>
                        <svg style={{ width: '48px', height: '48px', color: '#588157', animation: 'spin 1.5s linear infinite' }} viewBox="0 0 24 24" fill="none">
                            <circle style={{ opacity: 0.15 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path style={{ opacity: 0.6 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <h3 style={{ margin: 0, fontSize: '17px', color: '#4a534a', fontWeight: '500', letterSpacing: '0.2px' }}>Synchronizing Directory...</h3>
                    </div>
                </div>
                <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
            </div>
        );
    }

    return (
        <div style={pageContainerStyle}>
            <div style={contentWrapperStyle}>
                <div style={headerStyle}>
                    <div>
                        <h1 style={{ margin: '0 0 6px 0', padding: '10px 0', fontSize: '30px', color: '#2f3e35', fontWeight: '700', letterSpacing: '-0.5px' }}>
                            User Management System
                        </h1>
                        <p style={{ margin: 0, fontSize: '14px', color: '#6b776b', fontWeight: '400' }}>
                            Manage active system user accounts and profiles.
                        </p>
                    </div>
                    <Link to="/add-user" style={{ textDecoration: 'none' }}>
                        <button style={{
                            ...actionButtonStyle,
                            background: 'linear-gradient(135deg, #588157, #4a6b49)', // Calming deep sage green
                            color: '#ffffff',
                            borderColor: 'transparent',
                            padding: '12px 20px',
                            fontSize: '14px',
                            boxShadow: '0 4px 12px rgba(88, 129, 87, 0.15)'
                        }}
                        onMouseOver={(e) => (e.currentTarget.style.transform = 'translateY(-1px)')}
                        onMouseOut={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
                        >
                            <svg style={{ width: '18px', height: '18px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v12m6-6H6" />
                            </svg>
                            Add New User
                        </button>
                    </Link>
                </div>

                <div style={gridStyle} className="user-grid">
                    {users.map((user, index) => {
                        const colorPalette = colors[index % colors.length];

                        return (
                            <div 
                                key={user.id} 
                                style={{ 
                                    backgroundColor: '#ffffff', 
                                    borderRadius: '16px', 
                                    border: '1px solid #e6eae6',
                                    padding: '0 0 16px 0',
                                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.015)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                    overflow: 'hidden',
                                    position: 'relative'
                                }}
                            >
                                <div style={{ height: '5px', background: colorPalette.gradient }} />

                                <div style={{ padding: '8px' }}>
                                    <UserCard user={user} />
                                </div>

                                <div style={{ display: 'flex', gap: '8px', padding: '0 16px', marginTop: '4px' }}>
                                    <Link to={`/users/${user.id}`} style={{ textDecoration: 'none', flex: 1 }}>
                                        <button 
                                            style={actionButtonStyle}
                                            onMouseOver={(e) => { e.currentTarget.style.color = '#588157'; e.currentTarget.style.borderColor = '#588157'; }}
                                            onMouseOut={(e) => { e.currentTarget.style.color = '#5c675c'; e.currentTarget.style.borderColor = '#dcdfdc'; }}
                                        >
                                            Details
                                        </button> 
                                    </Link>

                                    <Link to={`/edit-user/${user.id}`} style={{ textDecoration: 'none', flex: 1 }}>
                                        <button 
                                            style={actionButtonStyle}
                                            onMouseOver={(e) => { e.currentTarget.style.color = '#4c5c68'; e.currentTarget.style.borderColor = '#4c5c68'; }}
                                            onMouseOut={(e) => { e.currentTarget.style.color = '#5c675c'; e.currentTarget.style.borderColor = '#dcdfdc'; }}
                                        >
                                            Edit
                                        </button>
                                    </Link> 
                                
                                    <button
                                        onClick={() => {
                                            const confirmDelete = window.confirm("Are you sure you want to delete this user?");
                                            if (confirmDelete) {
                                                dispatch(deleteUser(user.id));
                                            }
                                        }}
                                        style={{
                                            ...actionButtonStyle,
                                            color: '#aa6c6c', // Relaxed, soft clay-red instead of alarming bright red
                                            borderColor: '#f2e6e6',
                                            backgroundColor: '#faf6f6'
                                        }}
                                        onMouseOver={(e) => {
                                            e.currentTarget.style.backgroundColor = '#f5eded';
                                            e.currentTarget.style.borderColor = '#d49b9b';
                                        }}
                                        onMouseOut={(e) => {
                                            e.currentTarget.style.backgroundColor = '#faf6f6';
                                            e.currentTarget.style.borderColor = '#f2e6e6';
                                        }}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {!loading && users.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '48px', backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e9ece9', marginTop: '24px' }}>
                        <p style={{ margin: 0, color: '#828c82', fontSize: '14px' }}>No active user profiles available in directory.</p>
                    </div>
                )}
            </div>

            <style>{`
                @media (min-width: 1200px) {
                    .user-grid {
                        grid-template-columns: repeat(4, 1fr) !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default UserList;