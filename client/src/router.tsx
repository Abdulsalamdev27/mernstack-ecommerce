import { createBrowserRouter } from "react-router-dom";
import { CustomerLayout } from "./components/layout/CustomerLayout";
import { PublicOnlyLayout } from "./components/auth/PublicOnlyLayout";
import { StoreHome } from "./pages/customer/Home";
import { SignInPage } from "./pages/auth/sign-in";
import { SignUpPage } from "./pages/auth/sign-up";
import { ProtectedLayout } from "./components/auth/ProctectedLayout";
import { CustomerProfile } from "./pages/customer/Profile";


export const router = createBrowserRouter([
    {
        path : "/",
        element : <CustomerLayout />,
        children : [
            {
                index : true,
                element : <StoreHome/>,
            },
            {
                element: <PublicOnlyLayout/>,
                children : [
                    {
                        path : "sign-in/*",
                        element : <SignInPage />
                    },
                    {
                        path :"sign-up/*",
                        element : <SignUpPage />
                    }
                ]

            },
            {
                element : <ProtectedLayout />,
                children : [ 
                    {
                        path : 'profile',
                        element : <CustomerProfile />
                    }

                ]
            }

        ],
    },
]);