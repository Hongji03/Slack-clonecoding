import { Navigate, Route, Routes } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import Home from './pages/home/Home';
import Login from './pages/login/Login';
import Price from './pages/price/Price';
import TalkToSlack from './pages/talktoslack/TalkToSlack';

const App = () => {
    return (
        <Routes>
            <Route element={<RootLayout />}>
                <Route index element={<Navigate to="/home" replace />} />
                <Route path="/home" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/price" element={<Price />} />
                <Route path="/talktoslack" element={<TalkToSlack />} />
            </Route>
        </Routes>
    );
}

export default App
