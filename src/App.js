import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Onboarding from './pages/Onboarding'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Home from './pages/Home'
import SiteList from './pages/SiteList'
import SiteDetail from './pages/SiteDetail'
import BookingForm from './pages/BookingForm'
import CinemaList from './pages/CinemaList'
import CinemaDetail from './pages/CinemaDetail'
import MenuPage from './pages/MenuPage'
import Cart from './pages/Cart'
import MyPage from './pages/MyPage'
import Reservations from './pages/Reservations'
import Checkin from './pages/Checkin'
import AdminDashboard from './pages/AdminDashboard'
import Kiosk from './pages/Kiosk'
import BottomNav from './components/BottomNav'
import ChatButton from './components/ChatButton'

export default function App(){
  return React.createElement(
    'div',
    { className: 'app-root' },
    React.createElement(
      'div',
      { className: 'mobile-frame' },
      React.createElement(
        Routes,
        null,
        React.createElement(Route, { path: '/', element: React.createElement(Onboarding, null) }),
        React.createElement(Route, { path: '/login', element: React.createElement(Login, null) }),
        React.createElement(Route, { path: '/signup', element: React.createElement(Signup, null) }),
        React.createElement(Route, { path: '/home', element: React.createElement(Home, null) }),
        React.createElement(Route, { path: '/sites', element: React.createElement(SiteList, null) }),
        React.createElement(Route, { path: '/sites/:id', element: React.createElement(SiteDetail, null) }),
        React.createElement(Route, { path: '/booking', element: React.createElement(BookingForm, null) }),
        React.createElement(Route, { path: '/cinema', element: React.createElement(CinemaList, null) }),
        React.createElement(Route, { path: '/cinema/:id', element: React.createElement(CinemaDetail, null) }),
        React.createElement(Route, { path: '/menu', element: React.createElement(MenuPage, null) }),
        React.createElement(Route, { path: '/cart', element: React.createElement(Cart, null) }),
        React.createElement(Route, { path: '/mypage', element: React.createElement(MyPage, null) }),
        React.createElement(Route, { path: '/reservations', element: React.createElement(Reservations, null) }),
        React.createElement(Route, { path: '/checkin', element: React.createElement(Checkin, null) }),
        React.createElement(Route, { path: '/admin', element: React.createElement(AdminDashboard, null) }),
        React.createElement(Route, { path: '/kiosk', element: React.createElement(Kiosk, null) }),
        React.createElement(Route, { path: '*', element: React.createElement('div', { style: { padding: 20 } }, '페이지를 찾을 수 없습니다. ', React.createElement('br'), React.createElement(Link, { to: '/home' }, '홈으로')) })
      ),
      React.createElement(BottomNav, null),
      React.createElement(ChatButton, null)
    )
  )
}
// App implementation finished above. No re-exports required.
 
