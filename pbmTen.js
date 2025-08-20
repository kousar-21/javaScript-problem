
//problem ten
// Write a function that prints numbers from 1 to 20.
/*
Example:
For multiples of 3, print "Ping"
For multiples of 5, print "Pong"
For multiples of both 3 and 5, print "PingPong"
If the number is not a multiple of 3 or 5, print the number itself
**/
function pingPong() {
    for (let index = 1; index <= 20; index++) {
        if (index % 3 === 0 && index % 5 === 0) {
            console.log("PingPong");
        }
        else if (index % 3 === 0) {
            console.log("Ping");
        }
        else if (index % 5 === 0) {
            console.log("Pong");
        }
        else {
            console.log(index)
        }

    }

}

pingPong()