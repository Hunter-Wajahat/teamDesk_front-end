
import './App.css'
import EmployeeSignup from './components/employeeSignUp/employee_signup'
import Navbar from './components/navBar/navBar'
import SideBar from './components/side-bar/sideBar'
import { Outlet, createBrowserRouter, RouterProvider } from 'react-router'


function Layout() {
  return (
    <>
      <div className='flex'>
        <Navbar />
        <SideBar />
        <div className="conten">
        <Outlet/>
        </div>
        <h1 className='mt-5'>TeamDesk</h1>
      </div>
    </>
  )
}

const router = createBrowserRouter([
  {
    path:"/",
    element: <Layout/>,
    children:[
      {
        path:"/home"
      }
    ]
  },
  {
    path:"/emp_sign_up",
    element:<EmployeeSignup/>
  }
])


function App() {

  return <RouterProvider router={router}/>

}

export default App
