Shery.imageEffect(".back", { style: 5, config: { "a": { "value": 2, "range": [0, 30] }, "b": { "value": 0.75, "range": [-1, 1] }, "zindex": { "value": "-999", "range": [-9999999, 9999999] }, "aspect": { "value": 2.1310452418096726 }, "ignoreShapeAspect": { "value": true }, "shapePosition": { "value": { "x": 0, "y": 0 } }, "shapeScale": { "value": { "x": 0.5, "y": 0.5 } }, "shapeEdgeSoftness": { "value": 0, "range": [0, 0.5] }, "shapeRadius": { "value": 0, "range": [0, 2] }, "currentScroll": { "value": 0 }, "scrollLerp": { "value": 0.07 }, "gooey": { "value": true }, "infiniteGooey": { "value": true }, "growSize": { "value": 4, "range": [1, 15] }, "durationOut": { "value": 1, "range": [0.1, 5] }, "durationIn": { "value": 1.5, "range": [0.1, 5] }, "displaceAmount": { "value": 0.5 }, "masker": { "value": true }, "maskVal": { "value": 1, "range": [1, 5] }, "scrollType": { "value": 0 }, "geoVertex": { "range": [1, 64], "value": 1 }, "noEffectGooey": { "value": true }, "onMouse": { "value": 1 }, "noise_speed": { "value": 0.84, "range": [0, 10] }, "metaball": { "value": 0.23, "range": [0, 2], "_gsap": { "id": 3 } }, "discard_threshold": { "value": 0.49, "range": [0, 1] }, "antialias_threshold": { "value": 0, "range": [0, 0.1] }, "noise_height": { "value": 0.2, "range": [0, 2] }, "noise_scale": { "value": 15.27, "range": [0, 100] } }, gooey: true });


var elems = document.querySelectorAll(".elem");

elems.forEach(elem => {
    var allh1 = elem.querySelectorAll("h1");
    var index = 0;
    var animating = false;
    document.querySelector("#main").addEventListener("click", function () {
        if (!animating) {   //runs when the animating value is false 
            animating = true;
            gsap.to(allh1[index], {
                top: "-=100%",
                ease: "expo.inOut",
                duration: 1,
                onComplete: function () {     //this will return the elem h1 back again
                    gsap.set(this._targets[0], { top: "100%" });
                    animating = false;
                }
            });
            index === allh1.length - 1 ? index = 0 : index++;  //if the index value equal to allh1 length so index is 0 otherwise keep it increasing
            gsap.to(allh1[index], {
                top: "-=100%",
                ease: "expo.inOut",
                duration: 1,
            });
        }

    });

});