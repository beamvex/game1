const speed = 3;

let direction = speed;

const MoveFinger = (entities, { touches, events, dispatch }) => {

    //-- I'm choosing to update the game state (entities) directly for the sake of brevity and simplicity.
    //-- There's nothing stopping you from treating the game state as immutable and returning a copy..
    //-- Example: return { ...entities, t.id: { UPDATED COMPONENTS }};
    //-- That said, it's probably worth considering performance implications in either case.

    /*
    touches.filter(t => t.type === "move").forEach(t => {
        let finger = entities[t.id];
        if (finger && finger.position) {
            finger.position = [
                finger.position[0] + t.delta.pageX,
                finger.position[1] + t.delta.pageY
            ];
        }
    });
    */

    let ball = entities[1];

    ball.position[0] += direction;
    ball.position[1] += direction;

    if (ball.position[0] > 200) {
        direction = 0 - speed;
    }

    if (ball.position[0] < 40) {
        direction = speed;
    }

    return entities;
};

export { MoveFinger };