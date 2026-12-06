import {
    Field,
    FieldDescription,
    FieldLabel,
  } from "@/components/ui/field"
  import { Input } from "@/components/ui/input"

  type InputFieldProps = {
    value: string,
    onChange: (value: string) => void;
  } 


  
  export function InputField({value, onChange}: InputFieldProps) {
    return (
      <Field>
        <FieldLabel htmlFor="input-field-exercise">Exercise</FieldLabel>
        <Input
          id="input-field-exercise"
          type="text"
          placeholder="Enter exercise"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <FieldDescription>
            Enter exercise
        </FieldDescription>
      </Field>
    )
  }
  