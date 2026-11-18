import showLogs from "../1_reuseable_components/ShowLogs.jsx";

if (showLogs === true)
{
    console.log("src/sub_web_pages/2_main_menu/ImageSlideshow.js");
}


import { useState, useEffect } from 'react';

import redTriangle from "../0_universal_assets/shapes/red_triangle.png";
import greenSquare from "../0_universal_assets/shapes/green_square.png";
import blueCircle from "../0_universal_assets/shapes/blue_circle.png";

import '../../App.css';

const imageList = [
    redTriangle,
    greenSquare,
    blueCircle
];

function ImageSlideshow()
{
    const [imageIndex, setImageIndex] = useState(0);
    const [imageVisible, setImageVisible] = useState(true);

    useEffect(() => {

        const fadeOutTimer = setTimeout(() => {
            setImageVisible(false);
        }, 2500);

        const changeImageTimer = setTimeout(() => {

            setImageIndex((previousIndex) =>
                (previousIndex + 1) % imageList.length
            );

            setImageVisible(true);

        }, 3000);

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
