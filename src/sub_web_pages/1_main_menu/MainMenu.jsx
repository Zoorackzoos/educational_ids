import '../App.css'

function MainMenu()
{
  const navigation_bar_manu =
      <nav className='navigation_bar_manu'>
          <button onClick={() => navigate("/MainMenu")}>
            <img
                src="../0_universal_assets/home_icon.svg"
                alt="home icon. Goes to the main menu."
            />
          </button>
          <h1> Educational ML powered IDS </h1>
          <p> Dark Mode </p>

      </nav>

  return navigation_bar_manu;
}

export default MainMenu
