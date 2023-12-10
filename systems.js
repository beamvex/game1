import { Block } from "./block";
import { ICONS } from "./icons";
import { getGridPoint, getRandomInt } from "./utils";

const speed = 10;
let frame = 0;
let stop = false;
let direction = true;

const balls = [];

const gridStart = [10, 200];

const MoveFinger = (entities, { touches, events, dispatch }) => {

    const newEntities = [
        entities[0]
    ];

    if (frame % 10 == 0) {

        for (var i = 0; i < 10; i++) {
            var [j, k] = getGridPoint(i);

            balls.push({
                isBlock: true,
                position: [gridStart[0] + 40 * j, gridStart[1] + 40 * k],
                icon: ICONS[getRandomInt(19)],
                renderer: <Block />,
            });
        }

    }

    if (frame < 101) {
        frame++;

    } else {
        stop = true;
    }
    balls.map((ball, idx) => {

        if (ball.isBlock && !stop) {
            ball.position[1] += 4;
        }

        newEntities.push(ball);
    });

    /*
    let balls = entities.filter((ball, idx) => {
        if (frame == 10) {
            if (ball.isLoader) {
                return false;
            }
            return true;
        }
        return true;

    });
    */
    //console.log(balls)

    if (frame % 2 == 0) {
        for (var i = 0; i < newEntities.length; i++) {
            //console.log("really", balls[i]);

            if (newEntities[i].isTopBar) {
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
                newEntities[i].text = "Frame: " + frame;
            }
        }
    }

    return newEntities;
};

export { MoveFinger };
