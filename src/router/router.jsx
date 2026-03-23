import { createBrowserRouter } from "react-router-dom";
import mainRouter from "./mainRouter"; // private UI (after token validation)
import authRouter from "./authRouter"; // public UI 

const router = createBrowserRouter([authRouter, mainRouter]);

export default router;
