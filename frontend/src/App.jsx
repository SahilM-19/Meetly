import React, { useState, useEffect } from 'react'
import { Route, Routes, Navigate} from 'react-router'
import HomePage from './pages/HomePage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import NotificationPage from './pages/NotificationPage.jsx'
import OnboardingPage from './pages/OnboardingPage.jsx'
import ChatPage from './pages/ChatPage.jsx'
import CallPage from './pages/CallPage.jsx'
import FriendsPage from './pages/FriendsPage.jsx'
import { Toaster } from 'react-hot-toast'
import { useQuery } from '@tanstack/react-query'
import { axiosInstance } from './lib/axios.js'
import PageLoader from './components/PageLoader.jsx'
import { getAuthUser } from './lib/api.js'
import useAuthUser from './hooks/useAuthUser.js'
import Layout from "./components/Layout.jsx"
import { useThemeStore } from './store/useThemeStore.js'





const App = () => {

  const {isLoading, authUser} = useAuthUser();

  const {theme} = useThemeStore();

  const isAutheticated = Boolean(authUser)
  const isOnboarded = authUser?.isOnboarded

  if(isLoading) return <PageLoader />
 
  return (

    <div className="min-h-screen bg-base-100 text-base-content" data-theme={theme}>
      
      <Routes>
          
          <Route path="/" 
          element={isAutheticated && isOnboarded ? (
            <Layout showSidebar={true}>
              <HomePage />
            </Layout>
          ) : (
            <Navigate to={!isAutheticated ? "/login" : "/onboarding"} />
          )
          } 
          />


          <Route path="/signup" 
            element={
              !isAutheticated ? <SignUpPage /> : <Navigate to={isOnboarded ? "/" : "/onboarding"}/>
            }
          />


          <Route path="/login" 
            element={
              !isAutheticated ? <LoginPage /> : <Navigate to={isOnboarded ? "/" : "/onboarding"}/>
            } 
          />


          <Route path="/notification" element={isAutheticated && isOnboarded ? (
              <Layout showSidebar={true}> 
                <NotificationPage />
              </Layout>
            ) : (
              <Navigate to={!isAutheticated ? "/login" : "/onboarding"} />
            )} 
            />
          
          
          <Route path="/onboarding" element={isAutheticated ? (
            !isOnboarded ? ( 
              <OnboardingPage />
            ) : (
              <Navigate to="/" />
            )
          ):(
            <Navigate to="/login" />
          ) 
          } 
          />


          <Route path="/friends" element={isAutheticated && isOnboarded ? (
            <Layout showSidebar={true}>
              <FriendsPage />
            </Layout>
          ) : (
            <Navigate to={!isAutheticated ? "/login" : "/onboarding"} />
          )} />


          <Route path="/chat/:id" element={isAutheticated && isOnboarded ? (

            <Layout showSidebar = {false}>
              <ChatPage />
            </Layout>

          ) : (
            <Navigate to={!isAutheticated ? "/login" : "/onboarding"} />
          )} />


          <Route path="/call/:id" element={isAutheticated && isOnboarded ? (

            <CallPage />

          ) : (
            <Navigate to={!isAutheticated ? "/login" : "/onboarding"} />
          )} />

      </Routes>

      <Toaster position="top-right" reverseOrder={true} />

    </div>
  )
}

export default App
