'use client'

import { UserCogIcon, CircleUser, Mail, Phone, CalendarDays, Mars, BicepsFlexed, PersonStanding, Dumbbell, NotebookPen, Quote, TrendingUp, Activity, Crosshair, ScanEye, SportShoe} from "lucide-react"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import z from "zod"
import UnitInput from "@/src/entities/athlete-profile/ui/UnitInput"
import SelectField from "@/src/entities/athlete-profile/ui/SelectField"
import { editProfileScheme } from "../EditProfileForm.scheme"
import updateAthleteProfileAction from "../action/updateAthleteProfile.action"


import {
    Field,
    FieldLabel,
  } from "@/components/ui/field"
  
  import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
  } from "@/components/ui/input-group"

  import { Textarea } from "@/components/ui/textarea"
import { UserForProfile } from "@/src/entities/user/model/user.types"
import { AthleteProfile } from "@/src/entities/athlete-profile/athlete-profile.types"

  type formProps = {
    user: UserForProfile,
    profile: AthleteProfile,
  }
  

export default function EditProfileForm({user, profile}: formProps) {

    const genderItems = [
        { label: "Male", value: "male" },
        { label: "Female", value: "female" },
      ]

    const bodyTypeItems = [
        { label: 'Slim', value: 'slim'},
        { label: 'Athletic', value: 'athletic'},
        { label: 'Muscular', value: 'muscular'},
        { label: 'Solid', value: 'solid'},
    ]  

    const dominantHandItems = [
        { label: 'Left', value: 'left'},
        { label: 'Right', value: 'right'},
    ]

    const experienceItems = [
        { label: 'Less than a year', value: 'lessThanYear'},
        { label: '1-3 years', value: '1-3'},
        { label: '3-5 years', value: '3-5'},
        { label: '5-10 years', value: '5-10'},
        { label: 'More then 10 years', value: '10+'},
    ]

    const activityItems = [
        { label: 'Low', value: 'low'},
        { label: 'Normal', value: 'normal'},
        { label: 'High', value: 'high'},
    ]

    const goalItems = [
        { label: 'Fat loss', value: 'fatLoss'},
        { label: 'Muscle gain', value: 'muscleGain'},
        { label: 'Recomposition', value: 'recomposition'},
        { label: 'Maintenance', value: 'maintenance'},
    ]

    const focusItems = [
        { label: 'Strength', value: 'strength'},
        { label: 'Endurance', value: 'endurance'},
        { label: 'Muscle gain', value: 'muscleGain'},
        { label: 'Fitness', value: 'fitness'},
        { label: 'Maintain an Active Lifestyle', value: 'lifestyle'},
    ]

    const trainingsItems = [
        { label: 'Once per week', value: 'once'},
        { label: 'Two - Three per Week', value: '2-3'},
        { label: 'Three and more', value: '3+'},
    ]

    const editProfileForm = useForm<z.infer<typeof editProfileScheme>>({
        resolver: zodResolver(editProfileScheme),
        defaultValues: {
            firstName: user.firstName ?? '',
            lastName: user.lastName ?? '',
            email: user.email ?? '',
            phone: profile.phone ?? '',
            gender: profile.gender ?? '',
            height: String(profile.height) ?? '',
            weight: String(profile.weight) ?? '',
            bodyFat: String(profile.bodyFat) ?? '',
            bodyType: profile.bodyType ?? '',
            dominantHand: profile.dominantHand ?? '',
            experience: profile.experience ?? '',
            activity: profile.activityLevel ?? '',
            goal: profile.goal ?? '',
            focus: profile.focus ?? '',
            trainings: profile.workoutFrequency ?? '',
            bio: profile.bio ?? '',
            birthDay: String(profile.birthDay) ?? '',
        }
    })

    const { control ,register, handleSubmit, formState: {errors}} = editProfileForm

    const onSubmit = async (data: z.infer<typeof editProfileScheme>) => {
        console.log(data)
        await updateAthleteProfileAction(data)
    }

    return (
        <form id="edit-profile-form" onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
            <div className='border rounded-sm p-3'>
                <div className="flex gap-3">
                    <UserCogIcon />
                    <span>Personal Information</span>
                </div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-1 mt-4">
                    <Field className="gap-1">
                        <FieldLabel
                            htmlFor="firstName"
                            className={errors.email ? "text-red-500" : ""}
                        >
                            First name
                        </FieldLabel>
                        <InputGroup
                            className={`border rounded px-1 py-2 gap-2 ${
                                errors.email
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                        >
                            <InputGroupInput 
                                id="firstName"
                                type="text"
                                placeholder="Enter your first name"
                                {...register('firstName')}
                            />
                            <InputGroupAddon>
                                <CircleUser />
                            </InputGroupAddon>
                        </InputGroup>
                        <p className="h-5 text-sm text-red-500">
                            {errors.firstName?.message}
                        </p>
                    </Field>

                    <Field className="gap-1">
                        <FieldLabel
                            htmlFor="lastName"
                            className={errors.email ? "text-red-500" : ""}
                        >
                            Last name
                        </FieldLabel>
                        <InputGroup
                            className={`border rounded px-1 py-2 gap-2 ${
                                errors.email
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                        >
                            <InputGroupInput 
                                id='lastName'
                                type='text'
                                placeholder="Enter your last name"
                                {...register('lastName')}
                            />
                            <InputGroupAddon>
                                <CircleUser />
                            </InputGroupAddon>
                        </InputGroup>
                        <p className="h-5 text-sm text-red-500">
                            {errors.lastName?.message}
                        </p>
                    </Field>

                    <Field className="gap-1">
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
                                {...register('email')}
                            />
                            <InputGroupAddon>
                                <Mail />
                            </InputGroupAddon>
                        </InputGroup>
                        <p className="h-5 text-sm text-red-500">
                                {errors.email?.message}
                        </p>
                    </Field>

                    <Field className="gap-1">
                        <FieldLabel
                            htmlFor="phone"
                            className={errors.phone ? "text-red-500" : ""}
                        >
                            Phone number
                        </FieldLabel>
                        <InputGroup
                            className={`border rounded px-1 py-2 gap-2 ${
                                errors.email
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                        >
                            <InputGroupInput 
                                id="phone"
                                type="text"
                                placeholder="Enter your phone number"
                                {...register('phone')}
                            />
                            <InputGroupAddon>
                                <Phone />
                            </InputGroupAddon>
                        </InputGroup>
                        <p className="h-5 text-sm text-red-500">
                                {errors.phone?.message}
                        </p>
                    </Field>

                    <Field className="gap-1">
                        <FieldLabel
                            htmlFor="birthDay"
                            className={errors.birthDay ? "text-red-500" : ""}
                        >
                            Date of Birth
                        </FieldLabel>
                        <InputGroup
                            className={`border rounded px-1 py-2 gap-2 ${
                                errors.birthDay
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                        >
                            <InputGroupInput 
                                id="birthDay"
                                type="date"
                                placeholder="Enter your date of birth"
                                {...register('birthDay')}
                            />
                            <InputGroupAddon>
                                <CalendarDays />
                            </InputGroupAddon>
                        </InputGroup>
                        <p className="h-5 text-sm text-red-500">
                            {errors.birthDay?.message}
                        </p>
                    </Field>

                    <Field className="gap-1">
                        <FieldLabel
                            htmlFor="gender"
                            className={errors.gender ? "text-red-500" : ""}
                        >
                            Gender
                        </FieldLabel>
                        <InputGroup
                            className={`border rounded px-1 py-2 gap-2 ${
                                errors.gender
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                        >
                            <Controller
                                name="gender"
                                control={control}
                                render={({ field }) => (
                                    <SelectField id='gender' items={genderItems} label="Gender" value={field.value} onValueChange={field.onChange} placeholder='Select your gender'/>
                                )}
                            />
                            <InputGroupAddon>
                                <Mars />
                            </InputGroupAddon>
                        </InputGroup>
                        <p className="h-5 text-sm text-red-500">
                            {errors.gender?.message}
                        </p>
                    </Field>
                </div>
            </div>

            <div className="border rounded-sm p-3">
                <div className="flex gap-3">
                    <BicepsFlexed />
                    <span>Physical Information</span>
                </div>

                <div className="flex gap-6 mt-4">
                        <Field className="gap-1">
                            <FieldLabel
                                htmlFor="height"
                                className={errors.height ? "text-red-500" : ""}
                            >
                                Height
                            </FieldLabel>

                                <UnitInput id='height' unit="cm" placeholder="Enter your height" error={!!errors.height} {...register('height')}/>

                            <p className="h-5 text-sm text-red-500">
                                {errors.height?.message}
                            </p>
                        </Field>

                        <Field className="gap-1">
                            <FieldLabel
                                htmlFor="weight"
                                className={errors.weight ? "text-red-500" : ""}
                            >
                                Weight
                            </FieldLabel>
                            <UnitInput id='weight' unit="kg" placeholder="Enter your weight" error={!!errors.weight} {...register('weight')}/>
                            <p className="h-5 text-sm text-red-500">
                                {errors.weight?.message}
                            </p>
                        </Field>

                        <Field className="gap-1">
                            <FieldLabel
                                htmlFor="bodyFat"
                                className={errors.bodyFat ? "text-red-500" : ""}
                            >
                                Body fat
                            </FieldLabel>
                            <UnitInput id='bodyFat' unit="%" placeholder="Enter your body fat" error={!!errors.bodyFat} {...register('bodyFat')}/>
                            <p className="h-5 text-sm text-red-500">
                                {errors.bodyFat?.message}
                            </p>
                        </Field >

                </div>
                <div className="flex gap-6">
                    <Field className="gap-1">
                        <FieldLabel
                            htmlFor="bodyType"
                            className={errors.bodyType ? "text-red-500" : ""}
                        >
                            Body type
                        </FieldLabel>
                        <InputGroup
                            className={`border rounded px-1 py-2 gap-2 ${
                                errors.bodyType
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                        >
                            <Controller
                                name='bodyType'
                                control={control}
                                render={({ field }) => (
                                    <SelectField  id='bodyType' items={bodyTypeItems} label="Body type" value={field.value} onValueChange={field.onChange} placeholder='Select your body type'/>
                                )}
                            /> 
                            <InputGroupAddon>
                                <PersonStanding />
                            </InputGroupAddon>
                        </InputGroup>
                        <p className="h-5 text-sm text-red-500">
                            {errors.bodyType?.message}
                        </p>
                    </Field>

                    <Field className="gap-1">
                        <FieldLabel
                            htmlFor="dominantHand"
                            className={errors.dominantHand ? "text-red-500" : ""}
                        >
                            Dominant hand
                        </FieldLabel>
                        <InputGroup
                            className={`border rounded px-1 py-2 gap-2 ${
                                errors.dominantHand
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                        >
                            <Controller 
                                name="dominantHand"
                                control={control}
                                render={({ field }) => (
                                    <SelectField id="dominantHand" items={dominantHandItems} label="Dominant hand" value={field.value} onValueChange={field.onChange} placeholder="Select ypur dominant hand"/>
                                )}
                            />
                        
                        </InputGroup>
                    </Field>
                </div>
            </div>

            <div className="border rounded-sm p-3">
                <div className="flex gap-3">
                    <Dumbbell />
                    <span>Goals and Training</span>
                </div>
                <div className="flex gap-6 mt-4">
                    <Field className="gap-1"> 
                        <FieldLabel
                            htmlFor="experience"
                            className={errors.experience ? "text-red-500" : ""}
                        >
                            Training experience
                        </FieldLabel>
                        <InputGroup
                            className={`border rounded px-1 py-2 gap-2 ${
                                errors.experience
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                        >
                            <Controller 
                                name="experience"
                                control={control}
                                render={({ field }) => (
                                    <SelectField id="experience" items={experienceItems} label="Training experiencce" value={field.value} onValueChange={field.onChange} placeholder="Provide your treining experience"/>
                                )}
                            />
                            <InputGroupAddon>
                                <TrendingUp />
                            </InputGroupAddon>
                        </InputGroup>
                        <p className="h-5 text-sm text-red-500">
                            {errors.experience?.message}
                        </p>
                    </Field>

                    <Field className="gap-1">
                        <FieldLabel
                            htmlFor="activity"
                            className={errors.activity ? "text-red-500" : ""}
                        >
                            Current activity level
                        </FieldLabel>
                        <InputGroup
                            className={`border rounded px-1 py-2 gap-2 ${
                                errors.activity
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                        >
                            <Controller 
                                name="activity"
                                control={control}
                                render={({ field }) => (
                                    <SelectField id="activity" items={activityItems} label="Current activity level" value={field.value} onValueChange={field.onChange} placeholder="Provide your activity level"/>
                                )}
                            />
                            <InputGroupAddon>
                                <Activity />
                            </InputGroupAddon>
                        </InputGroup>
                        <p className="h-5 text-sm text-red-500">
                            {errors.activity?.message}
                        </p>
                    </Field>

                    
                    <Field className="gap-1">
                        <FieldLabel
                            htmlFor="goal"
                            className={errors.goal ? "text-red-500" : ""}
                        >
                            Goal
                        </FieldLabel>
                        <InputGroup
                            className={`border rounded px-1 py-2 gap-2 ${
                                errors.goal
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                        >
                            <Controller 
                                name="goal"
                                control={control}
                                render={({ field }) => (
                                    <SelectField id="goal" items={goalItems} label="Goal" value={field.value} onValueChange={field.onChange} placeholder="Provide your goal"/>
                                )}
                            />
                            <InputGroupAddon>
                                <Crosshair />
                            </InputGroupAddon>
                        </InputGroup>
                        <p className="h-5 text-sm text-red-500">
                            {errors.goal?.message}
                        </p>
                    </Field>
                </div>
                <div className="flex gap-6">
                    <Field className="gap-1">
                        <FieldLabel
                            htmlFor="focus"
                            className={errors.focus ? "text-red-500" : ""}
                        >
                            Primary Focus
                        </FieldLabel>
                        <InputGroup
                            className={`border rounded px-1 py-2 gap-2 ${
                                errors.focus
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                        >
                            <Controller 
                                name="focus"
                                control={control}
                                render={({ field }) => (
                                    <SelectField id="focus" items={focusItems} label="Focus" value={field.value} onValueChange={field.onChange} placeholder="Provide your primary focus"/>
                                )}
                            />
                            <InputGroupAddon>
                                <ScanEye />
                            </InputGroupAddon>
                        </InputGroup>
                        <p className="h-5 text-sm text-red-500">
                            {errors.focus?.message}
                        </p>
                    </Field>

                    <Field className="gap-1">
                        <FieldLabel
                            htmlFor="trainings"
                            className={errors.trainings ? "text-red-500" : ""}
                        >
                            Trainings per Week
                        </FieldLabel>
                        <InputGroup
                            className={`border rounded px-1 py-2 gap-2 ${
                                errors.trainings
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                        >
                            <Controller 
                                name="trainings"
                                control={control}
                                render={({ field }) => (
                                    <SelectField id="trainings" items={trainingsItems} label="Trainings" value={field.value} onValueChange={field.onChange} placeholder="Provide your trainings per week"/>
                                )}
                            />
                            <InputGroupAddon>
                                <SportShoe />
                            </InputGroupAddon>
                        </InputGroup>
                        <p className="h-5 text-sm text-red-500">
                            {errors.focus?.message}
                        </p>
                    </Field>
                </div>
            </div>

            <div className="border rounded-sm p-3">
                <div className="flex gap-3">
                    <NotebookPen />
                    <span>About you</span>
                </div>
                <div className="flex mt-4">
                    <Field className="gap-1">
                        <FieldLabel htmlFor="bio">Bio</FieldLabel>
                        <Textarea id="bio" placeholder="Type your message here." {...register('bio')}/>
                    </Field>
                </div>
            </div>
        </form>

    )
}






