function knightMoves(start, end) {
    const moves = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];

    function isValid(x, y) {
        return x >= 0 && x < 8 && y >= 0 && y < 8;
    }

    const queue = [[start, [start]]];
    const visited = [start.toString()];

    while (queue.length > 0) {
        const [current, path] = queue.shift();
        const [x, y] = current;

        if (x === end[0] && y === end[1]) {
            console.log(`You made it in ${path.length - 1} moves! Here's your path : `);
            path.forEach(pos => console.log(pos));
            return path;
        }

        for (let [dx, dy] of moves) {
            const nx = x + dx;
            const ny = y + dy;
            const key = `${nx}, ${ny}`;

            if (isValid(nx, ny) && !visited.includes(key)) {
                visited.push(key);
                queue.push([[nx, ny], [...path, [nx, ny]]]);
            }
        }
    }
}

