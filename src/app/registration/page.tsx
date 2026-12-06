'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import z from "zod"
import { Controller, useForm } from "react-hook-form"
import { CircleUser, LockKeyhole, MailIcon } from "lucide-react"
import Link from "next/link"
import { registrationScheme } from "@/src/features/registration/action/registrationAction.types"
import registrationActon from "@/src/features/registration/action/registrationAction"

import {
    Field,
    FieldContent,
    FieldDescription,
    FieldLabel,
    FieldTitle,
  } from "@/components/ui/field"
  
  import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
  } from "@/components/ui/input-group"

  import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"




export default function RegistrationPage() {
    

    const registrationForm = useForm<z.infer<typeof registrationScheme>>({
        resolver: zodResolver(registrationScheme),
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
            password: '',
            confirmPassword: '',
            role: 'athlete',
        }
    })

    const {
        control,
        register,
        handleSubmit,
        formState: { errors },
      } = registrationForm

    const onSubmit = (data: z.infer<typeof registrationScheme>) => {
        registrationActon(data)
      }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-5 page-bg">

            <div className="flex flex-col gap-3 text-center">
                <span className="text-2xl font-bold">
                    Create account
                </span>

                <span className="italic text-gray-600">
                    Join Workout Planner and start your journey
                </span>
            </div>

            <div className="w-[400px] h-[510px] rounded-2xl bg-white p-8 shadow-md">
                <form 
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col gap-1"    
                >

                    <Field className="gap-0.5">
                        <FieldLabel
                            htmlFor="email"
                            className={errors.email ? "text-red-500" : ""}
                        >
                            Email 
                        </FieldLabel>
                        <InputGroup
                            className={`border rounded px-1 py-2 gap-2 ${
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

                    <div className="flex flex-row gap-3">
                        <Field className="gap-0.5">
                            <FieldLabel
                                htmlFor="password"
                                className={errors.password ? "text-red-500" : ""}
                            >
                                Password
                            </FieldLabel>
                            <InputGroup
                                className={`border rounded px-1 py-2 gap-2 ${
                                errors.password
                                    ? "border-red-500"
                                    : "border-gray-300"
                                }`}
                            >
                                <InputGroupInput
                                    id="password"
                                    type="password"
                                    placeholder="Enter password"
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

                        <Field className="gap-0.5">
                            <FieldLabel
                                htmlFor="confirmPassword"
                                className={errors.confirmPassword ? "text-red-500" : ""}
                            >
                                Confirm password
                            </FieldLabel>
                            <InputGroup
                                className={`border rounded px-1 py-2 gap-2 ${
                                errors.confirmPassword
                                    ? "border-red-500"
                                    : "border-gray-300"
                                }`}
                            >
                                <InputGroupInput
                                    id="confirmPassword"
                                    type="password"
                                    placeholder="Confirm password"
                                    {...register("confirmPassword")}
                                />
                                <InputGroupAddon>
                                    <LockKeyhole />
                                </InputGroupAddon>
                            </InputGroup>
                            <p className="h-5 text-sm text-red-500">
                                {errors.confirmPassword?.message}
                            </p>
                        </Field>
                    </div>

                    <div className="flex flex-row gap-3">
                        <Field className="gap-0.5">
                            <FieldLabel
                                htmlFor="firstName"
                                className={errors.firstName ? "text-red-500" : ""}
                            >
                                First name
                            </FieldLabel>
                            <InputGroup
                                className={`border rounded px-1 py-2 gap-2 ${
                                errors.firstName
                                    ? "border-red-500"
                                    : "border-gray-300"
                                }`}
                            >
                                <InputGroupInput
                                    id="firstName"
                                    type="text"
                                    placeholder="Your first name"
                                    {...register("firstName")}
                                />
                                <InputGroupAddon>
                                    <CircleUser />
                                </InputGroupAddon>
                            </InputGroup>
                            <p className="h-5 text-sm text-red-500">
                                {errors.firstName?.message}
                            </p>
                        </Field>

                        <Field className="gap-0.5">
                            <FieldLabel
                                htmlFor="lastName"
                                className={errors.lastName ? "text-red-500" : ""}
                            >
                                Last name
                            </FieldLabel>
                            <InputGroup
                                className={`border rounded px-1 py-2 gap-2 ${
                                errors.lastName
                                    ? "border-red-500"
                                    : "border-gray-300"
                                }`}
                            >
                                <InputGroupInput
                                    id="lastName"
                                    type="text"
                                    placeholder="Your last name"
                                    {...register("lastName")}
                                />
                                <InputGroupAddon>
                                    <CircleUser />
                                </InputGroupAddon>
                            </InputGroup>
                            <p className="h-5 text-sm text-red-500">
                                {errors.lastName?.message}
                            </p>
                        </Field>
                    </div>
                        <Controller
                            name="role"
                            control={control}
                            render={({ field }) => (
                                <RadioGroup
                                    value={field.value}
                                    onValueChange={field.onChange}
                                    className="flex flex-col gap-1"
                                >
                                    <FieldLabel htmlFor="athlete" className="w-auto">
                                        <Field orientation="horizontal">
                                            <FieldContent>
                                                <FieldTitle>Athlete</FieldTitle>
                                                <FieldDescription>
                                                    Plan your workouts on your own or with a coach
                                                </FieldDescription>
                                            </FieldContent>

                                            <RadioGroupItem 
                                                value="athlete" 
                                                id="athlete" 
                                            />
                                        </Field>
                                    </FieldLabel>

                                    <FieldLabel htmlFor="coach" className="w-auto">
                                        <Field orientation="horizontal">
                                            <FieldContent>
                                                <FieldTitle>Coach</FieldTitle>
                                                <FieldDescription>
                                                    Help others become stronger
                                                </FieldDescription>
                                            </FieldContent>

                                            <RadioGroupItem 
                                                value="coach" 
                                                id="coach" 
                                            />
                                        </Field>
                                    </FieldLabel>
                                </RadioGroup>
                            )}
                        />


                    <button
                        type="submit"
                        className="
                        mx-auto
                        my-5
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
                        Register
                    </button>
                </form>
                <span className="flex text-gray-500 text-xs justify-center">Already have an acount? <Link href='/login' className="text-blue-400 hover:underline">Sign In</Link></span>

                
            </div>

        </div>
    )
}