import { useState } from 'react'
import './App.css'
import AuthPage from './pages/AuthPage'
import Hello from './pages/hello'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home'
import 'bootstrap/dist/css/bootstrap.min.css';
import MarketsPage from './pages/MarketsPage'
import StockScreenerPage from './pages/StockScreenerPage'
import StockDetailPage from './pages/StockDetailPage'
import NewsPage from './pages/NewsPage'
import NewsDetailPage from './components/News/NewsDetailPage'
import WatchlistPage from './pages/WatchlistPage';
import DashboardPage from './pages/DashboardPage';





function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<AuthPage />} />
        <Route path="/hello" element={<Hello />} />
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/market' element={<MarketsPage></MarketsPage>}></Route>
        <Route path='/stocks' element={<StockScreenerPage></StockScreenerPage>}></Route>
        <Route path="/stock/:id" element={<StockDetailPage></StockDetailPage>} />
        <Route path='/news' element={<NewsPage></NewsPage>}></Route>
        <Route path="/news/:id" element={<NewsDetailPage></NewsDetailPage>} />
        <Route path="/watchlist" element={<WatchlistPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
