import { InputFieldProps } from './InputField.types'

export default function InputField ({label, error, ...props}: InputFieldProps) {
    return (
        <div>
            <label>{label}</label>
            <input
                className={`border w-full ${
                    error ? "border-red-500" : "border-gray-300"
                  }`}
                {...props}
            />
            {error && (
                <span className="text-red-500 text-sm">{error}</span>
            )}
        </div>
    )   
}