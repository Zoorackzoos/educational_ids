import showLogs from "../1_reuseable_components/ShowLogs.js";

if (showLogs === true)
{
    console.log("src/sub_web_pages/2_main_menu/ImageSlideshow.js");
}


import { useState, useEffect } from 'react';

/*
import redTriangle from "../0_universal_assets/shapes/red_triangle.png";
import greenSquare from "../0_universal_assets/shapes/green_square.png";
import blueCircle from "../0_universal_assets/shapes/blue_circle.png";
 */
import bruteForceAttackDiagram from "../0_universal_assets/fade_in_fade_out_diagrams/bruteForceAttackDiagram.png";
import ddosDiagram from "../0_universal_assets/fade_in_fade_out_diagrams/ddosDiagram.png";
import idsAntAndMagnifierDiagram from "../0_universal_assets/fade_in_fade_out_diagrams/idsAntAndMagnifierDiagram.png";
import idsDiagram from "../0_universal_assets/fade_in_fade_out_diagrams/idsDiagram.png";
import machineLearningDiagram from "../0_universal_assets/fade_in_fade_out_diagrams/machineLearningDiagram.png";
import phishingDiagram from "../0_universal_assets/fade_in_fade_out_diagrams/phishingDiagram.png";
import portScanningDiagram from "../0_universal_assets/fade_in_fade_out_diagrams/portScanningDiagram.png";
import sqlInjectionDiagram from "../0_universal_assets/fade_in_fade_out_diagrams/sqlInjectionDiagram.png";
import stickFigureWithApplicationDiagram from "../0_universal_assets/fade_in_fade_out_diagrams/stickFigureWithApplicationDiagram.png";

import '../../App.css';

const imageList = [
    //redTriangle,
    //greenSquare,
    //blueCircle
    bruteForceAttackDiagram,
    ddosDiagram,
    idsAntAndMagnifierDiagram,
    idsDiagram,
    machineLearningDiagram,
    phishingDiagram,
    portScanningDiagram,
    sqlInjectionDiagram,
    stickFigureWithApplicationDiagram
];

function ImageSlideshow()
{
    const [imageIndex, setImageIndex] = useState(0);
    const [imageVisible, setImageVisible] = useState(true);

    useEffect(() => {

        const timeout = 5000;

        const fadeOutTimer = setTimeout(() => {
            setImageVisible(false);
        }, timeout - (timeout / 6));

        const changeImageTimer = setTimeout(() => {

            setImageIndex((previousIndex) =>
                (previousIndex + 1) % imageList.length
            );

            setImageVisible(true);

        }, timeout);

        return () => {
            clearTimeout(fadeOutTimer);
            clearTimeout(changeImageTimer);
        };

    }, [imageIndex]);

    return (
        <div className="main_menu__image_slideshow">

            <img
                src={imageList[imageIndex]}
                alt={`Slideshow image ${imageIndex + 1}`}
                className={`main_menu__image_slideshow__image ${
                    imageVisible ? "" : "hidden"
                }`}
            />

        </div>
    );
}

export default ImageSlideshow;
