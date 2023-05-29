import { RequestHandler } from 'express';
import { Rcon } from 'rcon-client';

const rcon = new Rcon({
  host: process.env.RCON_HOST,
  password: process.env.RCON_PASSWORD,
  port: Number(process.env.RCON_PORT)
});

rcon.connect();

rcon.on('connect', () => console.log('Connected to RCON server'))
  .on('end', () => rcon.connect());

const rconMiddleware: RequestHandler = (req, res, next) => {
  req.rcon = rcon;
  next();
};

export default rconMiddleware;