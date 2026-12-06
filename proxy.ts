import { auth } from "@/src/auth";
import { NextResponse } from "next/server";
import { ROUTE_ACCESS } from "./src/shared/constants/routes/route-access"; 

const protectedRoutes = Object.entries(ROUTE_ACCESS);

export default auth((req) => {
    const { pathname } = req.nextUrl;

    const matchedRoute = protectedRoutes.find(([route]) =>
        pathname.startsWith(route)
    );

    // маршрут публичный
    if (!matchedRoute) {
        return NextResponse.next();
    }

    // пользователь не авторизован
    if (!req.auth) {
        return NextResponse.redirect(
            new URL("/login", req.url)
        );
    }

    const [, requiredRole] = matchedRoute;

    // роль не подходит
    if (req.auth.user.activeRole !== requiredRole) {
        return NextResponse.redirect(
            new URL("/dashboard", req.url)
        );
    }

    return NextResponse.next();
});


export const config = {
    matcher: [
        "/user/:path*",
        "/coach/:path*",
    ],
};

//proxy
