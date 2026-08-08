import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Register from "./pages/Register";
import Product from "./pages/Product";
import AllProducts from "./pages/AllProducts";

const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "about",
                element: <About />
            },
            {
                path: "register",
                element: <Register />
            },
            {
                path: "product",
                element: <Product />
            },
            {
                path: "all-products",
                element: <AllProducts />
            }
        ]
    }
])

export default myRouter