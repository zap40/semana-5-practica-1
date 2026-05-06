const Dashboard = ({ children }) => {
    return (
    <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '20px', 
        padding: '40px' 
    }}>
        {children}
    </div>
    );
};
export default Dashboard;