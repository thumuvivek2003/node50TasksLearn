const EventEmitter = require('events');
const emitter = new EventEmitter();

// Listener for user login
emitter.on('login', (user) => {
  console.log(`${user} logged in successfully!`);
});

// Listener for error
emitter.on('error', (err) => {
  console.log(`Error occurred: ${err}`);
});

// Emitting events
emitter.emit('login', 'Vivek');
emitter.emit('error', 'Invalid credentials');
