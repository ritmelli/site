// The commands of the app's window on this page go to the player of the page the window is in.
export const send = (name, args) => window.parent.ritmelli.player.send(name, args);
// The search of the app tells no reply apart from a refusal by this key.
export const NO_REPLY = 'send.no_reply';
