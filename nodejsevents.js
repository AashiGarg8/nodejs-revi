const EventEmitter = require('events');

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();
myEmitter.on('event', () => {
    console.log('an event occured!');
});
myEmitter.emit('event');

console.log("script is running");
console.log("script is still running");
myEmitter.emit('event');
 