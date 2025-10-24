import React from 'react'
import { Route, Routes } from 'react-router'
import HomePage from "./pages/HomePage"
import CreatePage from "./pages/CreatePage"
import NoteDetailPage from "./pages/NoteDetailPage"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import LandingPage from "./pages/LandingPage"
import ProtectedRoute from "./components/ProtectedRoute"
import { AuthProvider, useAuth } from "./contexts/AuthContext"
import toast from 'react-hot-toast'


const AppContent = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#0A0F1C_60%,#1560BD_100%)]" />

      <Routes>
        {user ? (
          <>
            <Route path='/' element={<HomePage/>}></Route>
            <Route path='/create' element={<CreatePage/>}></Route>
            <Route path='/note/:id' element={<NoteDetailPage/>}></Route>
            <Route path='/login' element={<LoginPage/>}></Route>
            <Route path='/register' element={<RegisterPage/>}></Route>
          </>
        ) : (
          <>
            <Route path='/' element={<LandingPage/>}></Route>
            <Route path='/login' element={<LoginPage/>}></Route>
            <Route path='/register' element={<RegisterPage/>}></Route>
            <Route path='/create' element={<ProtectedRoute><CreatePage/></ProtectedRoute>}></Route>
            <Route path='/note/:id' element={<ProtectedRoute><NoteDetailPage/></ProtectedRoute>}></Route>
          </>
        )}
      </Routes>
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App