import { Outlet } from "react-router";

export function Dashboard() {
    return (
        <div>
            <div className="dashboardContainer">
                <Outlet />
            </div>
        </div>
    )
}
export default Dashboard;