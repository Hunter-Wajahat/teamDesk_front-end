
import './App.css'
import EmployeeSignup from './components/employeeSignUp/employee_signup'
import Navbar from './components/navBar/navBar'
import SideBar from './components/side-bar/sideBar'
import { Outlet, createBrowserRouter, RouterProvider } from 'react-router'
import Welcome from './components/welcome_screen/welcomesc'
import SeniorSignup from './components/senior_signUp/senior_signUp'
import { useValidateAuthQuery } from '../redux/features/authSlice/validate_auth.js'
import LoginRequired from './components/not_logedIn/not_loged_in'
import Loading from './components/loader/loader'


function Layout() {
    const { data, isError, error, isLoading } = useValidateAuthQuery();

  console.log("Auth validation response:", data)
  if (isError) console.error("Auth validation failed:", error)

    if(isLoading){
      return <Loading/>
    }

    if(!data.loged_in){
      return <LoginRequired/>
    }

  return (
    <>
      <div className='flex'>
        <Navbar />
        <SideBar />
        <div className="content flex justify-center items-center w-[90%]">
          <Outlet />
        </div>
        <h1 className='mt-5'>TeamDesk</h1>
      </div>
    </>
  )
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/welcome",
        element: <Welcome />
      }
    ]
  },
  {
    path: "/emp_sign_up",
    element: <EmployeeSignup />
  },
  {
    path: "/senior_sign_up",
    element: <SeniorSignup />
  },

])


function App() {

  return <RouterProvider router={router} />

}

export default App
