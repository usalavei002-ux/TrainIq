export type ActionResult = 
| {
    success: true
}
| {
    success: false
    error: string
}

export type VerifyCodeParams = {
    email: string, 
    code: string,
}