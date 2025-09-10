import React from "react";
import "./../styles.css"; // import styles

const BouncingDotsLoader = ({ color = "#4cafef", size = 10, gap = 8 }) => {
    return (
        <div
            className="dots-loader"
            style={{ gap: `${gap}px` }}
        >
            <div
                className="dot"
                style={{ background: color, width: size, height: size }}
            ></div>
            <div
                className="dot"
                style={{ background: color, width: size, height: size }}
            ></div>
            <div
                className="dot"
                style={{ background: color, width: size, height: size }}
            ></div>
        </div>
    );
};

export default BouncingDotsLoader;
