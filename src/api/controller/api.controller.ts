import { type Request, type Response } from "express";

export const home = (req: Request, res: Response) => {
  res.send(`
    <form action="/login" method="POST">
      <label for="name">Name:</label>
      <input type="text" id="name" name="name" required />
      <br>

      <label for="password">Password:</label>
      <input type="password" id="password" name="password" required />
      <br>

      <button type="submit">Login</button>
    </form>
  `);
};

export const hello = (req: Request, res: Response) => {
  return res.status(200).send({ message: "Hello World" });
};

export const api = (req: Request, res: Response) => {
  return res.status(200).send({ message: "Hello World 1" });
};

export const api1 = (req: Request, res: Response) => {
  return res.status(200).send({ message: "Hello World 1" });
};
export const api2 = (req: Request, res: Response) => {
  return res.status(200).send({ message: "Hello World 2" });
};
export const api3 = (req: Request, res: Response) => {
  return res.status(200).send({ message: "Hello World 3" });
};
export const api4 = (req: Request, res: Response) => {
  return res.status(200).send({ message: "Hello World 4" });
};
export const api5 = (req: Request, res: Response) => {
  return res.status(200).send({ message: "Hello World 5" });
};

export const help = (req: Request, res: Response) => {
  return res.status(200).send({ message: "Call 100" });
};
