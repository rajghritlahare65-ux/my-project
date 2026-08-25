/* =========================================
   FINAL NO BUTTON SCRIPT
========================================= */


const noButton =
    document.getElementById("no");


/*
   Make sure button exists
*/

if (noButton) {


    /* =====================================
       MOVE FUNCTION
    ===================================== */

    function moveNoButton() {


        /*
           Change button from
           normal layout to viewport.
        */

        noButton.style.position =
            "fixed";


        noButton.style.zIndex =
            "999999";


        noButton.style.margin =
            "0";


        /*
           Get screen dimensions
        */

        const screenWidth =
            window.innerWidth;

        const screenHeight =
            window.innerHeight;


        /*
           Get REAL button dimensions
        */

        const buttonWidth =
            noButton.offsetWidth;

        const buttonHeight =
            noButton.offsetHeight;


        /*
           Safe distance from screen edge
        */

        const padding = 25;


        /*
           Calculate safe area
        */

        const minX =
            padding;

        const minY =
            padding;


        const maxX =
            Math.max(
                minX,
                screenWidth -
                buttonWidth -
                padding
            );


        const maxY =
            Math.max(
                minY,
                screenHeight -
                buttonHeight -
                padding
            );


        /*
           Generate random position
        */

        const randomX =
            minX +
            Math.random() *
            (
                maxX -
                minX
            );


        const randomY =
            minY +
            Math.random() *
            (
                maxY -
                minY
            );


        /*
           FINAL SAFETY CLAMP

           This guarantees that
           the button remains visible.
        */

        const safeX =
            Math.max(
                minX,
                Math.min(
                    randomX,
                    maxX
                )
            );


        const safeY =
            Math.max(
                minY,
                Math.min(
                    randomY,
                    maxY
                )
            );


        /*
           Smoothly move button
        */

        noButton.style.left =
            Math.round(safeX) +
            "px";


        noButton.style.top =
            Math.round(safeY) +
            "px";

    }



    /* =====================================
       DESKTOP
       Mouse touches button
    ===================================== */

    noButton.addEventListener(
        "mouseenter",
        function () {

            moveNoButton();

        }
    );



    /* =====================================
       MOBILE
       Finger touches button
    ===================================== */

    noButton.addEventListener(
        "touchstart",
        function (event) {

            /*
               Stop normal click behavior
            */

            event.preventDefault();


            /*
               RUN!
            */

            moveNoButton();

        },
        {
            passive: false
        }
    );



    /* =====================================
       POINTER SUPPORT
       Works on modern phones/tablets
    ===================================== */

    noButton.addEventListener(
        "pointerdown",
        function (event) {

            /*
               Only handle touch
               here.

               Mouse is already handled
               by mouseenter.
            */

            if (
                event.pointerType ===
                "touch"
            ) {

                event.preventDefault();

                moveNoButton();

            }

        }
    );



    /* =====================================
       KEEP BUTTON INSIDE SCREEN
       AFTER RESIZE / ROTATION
    ===================================== */

    window.addEventListener(
        "resize",
        function () {


            /*
               Only check if button
               has already moved.
            */

            if (
                noButton.style.position !==
                "fixed"
            ) {

                return;

            }


            const width =
                window.innerWidth;

            const height =
                window.innerHeight;


            const buttonWidth =
                noButton.offsetWidth;

            const buttonHeight =
                noButton.offsetHeight;


            const padding = 25;


            /*
               Current position
            */

            let x =
                parseFloat(
                    noButton.style.left
                );


            let y =
                parseFloat(
                    noButton.style.top
                );


            /*
               New safe limits
            */

            const maxX =
                Math.max(
                    padding,
                    width -
                    buttonWidth -
                    padding
                );


            const maxY =
                Math.max(
                    padding,
                    height -
                    buttonHeight -
                    padding
                );


            /*
               Keep inside screen
            */

            x =
                Math.max(
                    padding,
                    Math.min(
                        x,
                        maxX
                    )
                );


            y =
                Math.max(
                    padding,
                    Math.min(
                        y,
                        maxY
                    )
                );


            /*
               Apply corrected position
            */

            noButton.style.left =
                Math.round(x) +
                "px";


            noButton.style.top =
                Math.round(y) +
                "px";

        }
    );

}