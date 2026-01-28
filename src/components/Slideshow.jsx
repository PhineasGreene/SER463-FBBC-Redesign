import "./stylesheets/Slideshow.css"
import {useState} from "react";

function BubbleButton({ index, setIndex, activeIndex }) {
    function handleClick() {
        setIndex(index);
    }

    return (
        <div onClick={handleClick}
                className={`bubble-button ${
                    activeIndex === index ? "active" : "inactive"
                }`}
        />
    )
}

function Slideshow({ images }) {
    const [imageIndex, setImageIndex] = useState(0)
    const urls = images.map((name) => (`/images/${name}`))

    if (imageIndex > images.length) setImageIndex(0)

    function handleImageClick() {
        setImageIndex((imageIndex + 1) % urls.length);
    }

    return (
        <div className="slideshow">
            <img className="slideshow-image"
                 src={urls[imageIndex]}
                 alt="Image of product"
                 onClick={handleImageClick}
            />
            <div className="bubble-container">
                {
                    urls.length > 1 ? urls.map((_, i) => (
                        (<BubbleButton key={i}
                                       index={i}
                                       setIndex={setImageIndex}
                                       activeIndex={imageIndex}
                        />)
                    )) : null
                }
            </div>
        </div>
    )
}

export default Slideshow;