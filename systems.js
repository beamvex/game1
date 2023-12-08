import { Block } from "./block";

const speed = 10;
let frame = 0;
let direction = true;

const MoveFinger = (entities, { touches, events, dispatch }) => {

    frame++;

    if (frame > 50) {
        direction = !direction;
        frame = 0;
    }

    let balls = entities;

    //console.log(balls)

    for (var i = 0; i < balls.length; i++) {

        //console.log("really", balls[i]);

        if (balls[i].position) {
            let newPos = balls[i].position[1];

            if (direction) {
                newPos += speed;
            } else {
                newPos -= speed;
            }

            balls[i].position[1] = newPos;
        }
    }


    return entities;
};

export { MoveFinger };