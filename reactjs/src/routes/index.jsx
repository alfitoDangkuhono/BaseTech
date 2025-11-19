import {BrowserRouter, Routes, Route} from 'react-router-dom';
import HomePage from '../pages/HomePage';
import DashboardExample from '../pages/dashboard-example/Dashboard'


export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePage/>}/>
                <Route path="/dashboard-example" element={<DashboardExample/>} />
            </Routes>
        </BrowserRouter>   
    )
}