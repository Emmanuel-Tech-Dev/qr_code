import { BrowserRouter, Routes, Route } from 'react-router-dom'
import QRDisplay from './pages/QRDisplay'
import EntryForm from './pages/EntryForm'
import CompanyForm from './pages/CompanyForm'
import QRServer from './pages/QRServer'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<QRDisplay />} />
        <Route path="/qr-server" element={<QRServer />} />
        <Route path="/entry" element={<EntryForm />} />
        <Route path="/company/:slug" element={<CompanyForm />} />
      </Routes>
    </BrowserRouter>
  )
}