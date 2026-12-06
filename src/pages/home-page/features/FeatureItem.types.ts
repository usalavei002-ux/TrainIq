import type { CardProps } from "@/src/widgets/home-page/card"
import { ReactNode } from "react"

export type FeatureProps = Pick<CardProps, "title" | "desc"> & {icon: ReactNode} 