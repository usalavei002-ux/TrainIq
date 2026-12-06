'use client'

import { emailScheme } from "@/src/features/change-email/scheme/emailScheme"
import { Field, FieldLabel } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Mail, Lock } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import sendVerificationCodeAction from "@/src/features/change-email/action/sendEmail.action"
import { verifyCodeScheme } from "@/src/features/change-email/scheme/verifyCode.scheme"
import verifyCodeAction from "@/src/features/change-email/action/verifyCode.action"

export default function ChangeEmailPage({email}:{email: string}) {
    const [step, setStep] = useState<'email' | 'code'>('email')

    const [newEmail, setNewEmail] = useState<string>('')
    const [code, setCode] = useState<string>('')

    const [emailError, setEmailError] = useState<string>('')
    const [codeError, setCodeError] = useState<string>('')

    const sendCodeHandler = async () => {
        const result = emailScheme.safeParse(newEmail)
    
        if (!result.success) {
            setEmailError(result.error.issues[0].message)
            return
        }
    
        setEmailError('')
    
        const response = await sendVerificationCodeAction(
            result.data
        )
    
        if (!response.success) {
            setEmailError(response.error)
            return
        }
    
        setStep('code')
    }

    const verifyCodeHandler = async (newEmail: string) => {
        const result = verifyCodeScheme.safeParse({
            email: newEmail,
            code,
        })
    
        if (!result.success) {
            setCodeError(result.error.issues[0].message)
            return
        }
    
        setCodeError('')
    
        const response = await verifyCodeAction({
            email: result.data.email,
            code: result.data.code,
        })
    
        if (response.success === false) {
            setCodeError(response.error)
            return
        }
    
    }
    

    return (
        <div className="min-h-screen page-bg flex items-center justify-center">
            <div className="max-w-[48rem] w-full bg-white rounded-2xl shadow-lg">
                <div className="px-5 py-2">
                    <h1 className="text-2xl font-semibold">
                        Change Email
                    </h1>

                    <p className="text-muted-foreground">
                        Update the email address associated with your account.
                    </p>
                </div>

                <div className="flex flex-row gap-6 px-6">
                    <Field className="gap-1">
                        <FieldLabel>
                            Old Email
                        </FieldLabel>
                        <InputGroup>
                            <InputGroupInput 
                                disabled
                                value={email}
                            />
                            <InputGroupAddon>
                                <Mail />
                            </InputGroupAddon>
                        </InputGroup>
                    </Field>

                    <Field className="gap-1">
                        <FieldLabel
                            htmlFor="newEmail"
                            className={emailError ? "text-red-500" : ""}
                        >
                            New Email
                        </FieldLabel>
                        <InputGroup
                            className={`border rounded px-1 py-2 gap-2 ${
                                emailError
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                        >
                            <InputGroupInput 
                                id="newEmail"
                                type="email"
                                placeholder="Enter your new email"
                                value={newEmail}
                                onChange={(e) => setNewEmail(e.target.value)}
                            />
                            <InputGroupAddon>
                                <Mail color={`${emailError ? 'red' : 'black'}`}/>
                            </InputGroupAddon>
                        </InputGroup>
                        <p className="h-5 text-sm text-red-500">
                            {emailError}
                        </p>
                    </Field>

                </div>

                <div className="flex justify-center py-3">
                    <Button 
                        type="button" 
                        className='mx-auto my-3'
                        onClick={() => sendCodeHandler()}
                    >
                        Send verification code
                    </Button>
                </div>



                {step === 'code' && (
                    <div className="flex flex-row gap-6 px-6">
                        <Field className="gap-1">
                            <FieldLabel
                                htmlFor="code"
                                className={codeError ? "text-red-500" : ""}
                            >
                                Verify Code
                            </FieldLabel>
                            <InputGroup
                                className={`border rounded px-1 py-2 gap-2 ${
                                    codeError
                                        ? "border-red-500"
                                        : "border-gray-300"
                                }`}
                            >
                                <InputGroupInput 
                                    id="code"
                                    type="text"
                                    placeholder="Enter verify code sended on your email"
                                    value={code}
                                    onChange={(e) => setCode(e.target.value)}
                                />
                                <InputGroupAddon>
                                    <Lock />
                                </InputGroupAddon>
                            </InputGroup>
                            <p className="h-5 text-sm text-red-500">
                                {codeError}
                            </p>
                        </Field>
                        <div className="flex justify-center py-3">
                            <Button 
                                type="button" 
                                className='mx-auto my-3'
                                onClick={() => verifyCodeHandler(newEmail)}
                            >
                                Confirm code
                            </Button> 
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}


