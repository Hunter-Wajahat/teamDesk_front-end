import collegeLogo from '../../assets/collegeLogo.png'
import Employee_end from '../employee_endpoints/employee_end'
import HOD_end from '../hod_endpoints/hod_ends'
import HR_end from '../hr_endpoints/hr_endpoints'


const SideBar = () => {

  const uiType = localStorage.getItem("type");

  return (
    <aside className="app-sidebar" aria-label="Main navigation">
      <div className="app-sidebar-logo">
        <img src={collegeLogo} alt="College logo" />
      </div>
      <nav aria-label="Dashboard">
        {uiType === "employee" ? <Employee_end /> : uiType === "HOD" ? <HOD_end /> : uiType === "HR" ? <HR_end /> : null}
      </nav>
    </aside>
  )

}

export default SideBar
