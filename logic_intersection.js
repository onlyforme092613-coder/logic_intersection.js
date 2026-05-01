var modName = "Logic Intersection Mod";
var fileName = "logic_intersection.js";
var author = "Kaiden_0";
var description = "Mod for intersections in circuitry.";

elements.logic_intersection = {
    color: "#9090a0",
    behavior: behaviors.WALL,
    category: "machines",
    tick: function(pixel) {
        const x = pixel.x, y = pixel.y;
        const neighbors = [
            [1, 0], [-1, 0], [0, 1], [0, -1]
        ];

        for (let a = 0; a < neighbors.length; a++) {
            let ax = x + neighbors[a][0];
            let ay = y + neighbors[a][1];

            if (outOfBounds(ax, ay)) continue;

            let neighborPixel = pixelMap[ax][ay];
            
            if (neighborPixel && neighborPixel.charge > 0) {
                let targetX = x, targetY = y;
              
                if (ax === x - 1) { targetX = x + 1; }
                else if (ax === x + 1) { targetX = x - 1; }
                else if (ay === y - 1) { targetY = y + 1; }
                else if (ay === y + 1) { targetY = y - 1; }

                if (!outOfBounds(targetX, targetY)) {
                    let outPixel = pixelMap[targetX][targetY];
                    if (outPixel && elements[outPixel.element].conduct > 0) {
                        outPixel.charge = 1;
                    }
                }
            }
        }
    }
};
