const speed = 10;

let direction = speed;
let pos = 40;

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

    pos += direction;
    //ball.position[1] += (direction / 2);

    if (pos > 200) {
        direction = 0 - speed;
    }

    if (pos < 40) {
        direction = speed;
    }

    Object.keys(entities).map((ballId, idx) => {

        const ball = entities[ballId];

        ball.position[0] = pos;

    });

    return entities;
};

export { MoveFinger };