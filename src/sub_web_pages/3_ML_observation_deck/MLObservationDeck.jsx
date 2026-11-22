import showLogs from "../1_reuseable_components/ShowLogs.js";

if (showLogs === true)
{
    console.log("src/sub_web_pages/3_ML_observation_deck/MLObservationDeck.jsx");
}

import '../../App.css';
import NavigationBar from "../1_reuseable_components/NavigationBar.jsx";
import lady_and_duck_dancing_gif from "../0_universal_assets/gifs/lady_and_duck_dancing.gif"

function MLObservationDeck({ darkMode, setDarkMode })
{
    if (showLogs === true)
    {
        console.log("src/sub_web_pages/3_ML_observation_deck/MLObservationDeck.jsx --> MLObservationDeck");
    }

    return (
      <div
        className="universal_parent_div"
        data-theme={darkMode ? "dark" : "light"}
      >
          <NavigationBar
              title="Educatioinal ML Powered IDS - ML Observation deck"
              darkMode={darkMode}
              setDarkMode={setDarkMode}
          />
          <img
              src={lady_and_duck_dancing_gif}
              alt="girl dancing with a duck"
          />

      </div>
    )
}

export default MLObservationDeck;