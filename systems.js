import { Block } from "./block";
import { ICONS } from "./icons";
import { getRandomInt } from "./utils";

const speed = 10;
let frame = 0;
let direction = true;

const MoveFinger = (entities, { touches, events, dispatch }) => {
    frame++;

    if (frame > 50) {
        direction = !direction;
        frame = 0;
    }

    let balls = entities.filter((ball, idx) => {
        if (frame == 10) {
            if (ball.isLoader) {
                return false;
            }
            return true;
        }
        return true;

    });

    //console.log(balls)

    if (frame % 2 == 0) {
        for (var i = 0; i < balls.length; i++) {
            //console.log("really", balls[i]);

            if (balls[i].isTopBar) {
                //   let newPos = balls[i].position[1];

                //   if (direction) {
                //     newPos += speed;
                //   } else {
                //     newPos -= speed;
                //   }

                //let icon = getRandomInt(19);
                //balls[i].icon = ICONS[icon];
                //console.info("CHANGING ICON", icon);

                //balls[i].position[1] = newPos;
                balls[i].text = "Frame: " + frame;
            }
        }
    }

    return balls;
};

export { MoveFinger };
