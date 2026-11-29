// Get the current date and time
const now = new Date();

// Extract the current hour (0-23)
const hour = now.getHours();

// Initialize a variable to store the greeting message
let greetingMessage;

// Determine the time of day and set the greeting message accordingly
if (hour < 12) {
    greetingMessage = "Bună dimineața! Să-ți fie ziua plină de succese și mintea de înțelepciune! Nu uita: nu-i poți mulțumi pe toți. Deci, continuă!";
} else if (hour >= 12 && hour < 18) {
    greetingMessage = "Bună ziua! Să-ți fie ziua plină de succese și mintea de înțelepciune! Nu uita: nu-i poți mulțumi pe toți. Deci, continuă!";
} else {
    greetingMessage = "Bună seara! Nu uita: nu-i poți mulțumi pe toți.Deci, continuă. Noapte bună!";
}

// Display the alert with the determined greeting
alert(greetingMessage);