import express, {
  type Request,
  type Response,
  type NextFunction,
} from "express";

import morgan from "morgan";

const app = express();
const logger = morgan("dev");

const PORT = 4000;
const handleListening = () => {};
const handleHome = (req: Request, res: Response) => {
  return res.send("<h1>Answered!</h1>");
};
const handleLogin = (req: Request, res: Response, next: NextFunction) => {
  return res.send({ message: "Login Here!" });
};

app.use(logger);
app.get("/", handleHome);
app.get("/login", handleLogin);

app.listen(PORT, handleListening);
