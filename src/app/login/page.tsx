"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import z from "zod"
import { MailIcon, LockKeyhole } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from 'next/image'
import { socialLogin } from "@/src/features/social-login/socialLogin"
import { loginScheme } from "@/src/features/credentials-login/model/credential.scheme"




import {
  Field,
  FieldLabel,
} from "@/components/ui/field"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"

import { Checkbox } from "@/components/ui/checkbox"
import { loginAction } from "@/src/features/credentials-login/action/loginAction"



export default function LoginPage() {
  const loginForm = useForm<z.infer<typeof loginScheme>>({
    resolver: zodResolver(loginScheme),

    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  })


  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = loginForm


  const onSubmit = async (
    data: z.infer<typeof loginScheme>
  ) => {
  
    const result = await loginAction(data)
  
    if (result?.error) {
      console.log(result.error)
    }
  
  }


  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 page-bg">

      <div className="flex flex-col gap-3 text-center">
        <span className="text-2xl font-bold">
          Welcome back
        </span>

        <span className="italic text-gray-600">
          Sign in to continue tracking your progress
        </span>
      </div>


      <div className="w-[400px] h-[510px] rounded-2xl bg-white p-8 shadow-md">

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-1"
        >


          {/* EMAIL */}

          <Field className="gap-0.5">

            <FieldLabel
                htmlFor="email"
                className={errors.email ? "text-red-500" : ""}
            >
              Email
            </FieldLabel>
            <InputGroup
              className={`border rounded px-3 py-2 gap-2 ${
                errors.email
                  ? "border-red-500"
                  : "border-gray-300"
              }`}
            >

              <InputGroupInput
                id="email"
                type="email"
                placeholder="Enter your email"
                {...register("email")}
              />

              <InputGroupAddon>
                <MailIcon />
              </InputGroupAddon>

            </InputGroup>


            <p className="h-5 text-sm text-red-500">
                {errors.email?.message}
            </p>

          </Field>



          {/* PASSWORD */}

          <Field className="gap-0.5">

            <FieldLabel
              htmlFor="password"
              className={errors.password ? "text-red-500" : ""}
            >
              Password
            </FieldLabel>


            <InputGroup
              className={`border rounded px-3 py-2 gap-2 ${
                errors.password
                  ? "border-red-500"
                  : "border-gray-300"
              }`}
            >

              <InputGroupInput
                id="password"
                type="password"
                placeholder="Enter your password"
                {...register("password")}
              />

              <InputGroupAddon>
                <LockKeyhole />
              </InputGroupAddon>

            </InputGroup>

            <p className="h-5 text-sm text-red-500">
                {errors.password?.message}
            </p>

          </Field>



          {/* REMEMBER + FORGOT */}

          <div className="flex items-center justify-between">

            <Controller
              name="rememberMe"
              control={control}
              render={({ field }) => (

                <Field
                  orientation="horizontal"
                  className="w-auto"
                >

                  <Checkbox
                    id="rememberMe"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />

                  <FieldLabel htmlFor="rememberMe">
                    Remember me
                  </FieldLabel>

                </Field>

              )}
            />


            <Link
              href="/forgot-password"
              className="
                text-xs
                italic
                text-blue-400
                hover:underline
              "
            >
              Forgot password?
            </Link>

          </div>



          {/* BUTTON */}

          <button
            type="submit"
            className="
              mt-3
              w-full
              rounded-xl
              bg-indigo-500
              py-2
              text-white
              cursor-pointer
              transition
              hover:scale-[1.02]
              hover:bg-blue-700
              focus:outline-none
              focus:ring-2
              focus:ring-blue-700
            "
          >
            Login
          </button>


        </form>



        {/* DIVIDER */}

        <div className="my-6 flex items-center text-gray-500">

          <span className="h-px flex-1 bg-gray-300" />

          <span className="whitespace-nowrap px-3 text-sm">
            Or continue with
          </span>

          <span className="h-px flex-1 bg-gray-300" />

        </div>
        
        <div className="flex flex-col gap-3 items-center">
            <Button
                variant="outline"
                className="flex items-center gap-2 cursor-pointer w-[250px]" 
                type="button"
                name="action"
                value="google"
                onClick={() => socialLogin('google')}
            >
                <Image
                    src="/images/google-logo.svg" 
                    alt="Google"
                    width={30}
                    height={30}
                />
                Continue with Google
            </Button>

            <Button
                variant="outline"
                className="flex items-center gap-2 cursor-pointer w-[250px]" 
                type="button"
                name="action"
                value="facebook"
                onClick={() => socialLogin('facebook')}
            >
                <Image
                    src="/images/facebook-icon-logo-svgrepo-com.svg" 
                    alt="Facebook"
                    width={20}
                    height={20}
                />
                Continue with Facebook
            </Button>

            
        </div>
            <span className="flex mt-8.5 text-gray-500 text-xs justify-center">Don't have an acount? <Link href='/registration' className="text-blue-400 hover:underline">Sign Up</Link></span>
      </div>

    </div>
  )
}