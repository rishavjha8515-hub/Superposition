import { useEffect, useState } from "react";

export function useOrientation() {
    const [ state, setState ] = useState(()  => getOrientationState());

    useEffect(()  => {
        function handleChange() {
            setState(getOrientationState());
        }

        window.addEventListener("resize", handleChange);
        window.addEventListener("orientationchange", handleChange);

        return() => {
            window.removeEventListener("resize", handleChange);
            window.removeEventListener("orientationchange", handleChange);
        };
    }, []);

    return state;

    function getOrientationState() {
        const width = window.innerWidth;
        const height = window.innerHeight;

        const isLandscape = width > height;

        const shorterSide = Math.min(width, height);
        const isSmallScreen = shorterSide < 480;

        return { isLandscape, isSmallScreen, width, height};
    }
}
