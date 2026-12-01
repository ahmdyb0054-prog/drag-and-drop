import {valdation} from './valdationType.js'
export const assignvalidation =  (titleValue: string, decsValue: string)=>{
    const titleRule :valdation = {

        type:"title",
        value:titleValue,
        required:true,
        minLength:4,
        maxLength:20,

     }
    const decsRule :valdation = {

        type:"description",
        value:decsValue,
        required:true,
        minLength:10,
        maxLength:100,
    }
      return [titleRule,decsRule]; 
}

  export const handleError = (inputRule: valdation)=>{
    let errorMsg:string="";
    // required
if (inputRule.required && inputRule.value.trim().length === 0) {
  errorMsg = `${inputRule.type} is required`;
}

// min length
if (
  inputRule.minLength &&
  inputRule.minLength > inputRule.value.trim().length
) {
  errorMsg = `${inputRule.type} must be at least ${inputRule.minLength} characters}`;
}
if (
  inputRule.maxLength &&
  inputRule.maxLength < inputRule.value.trim().length
) {
  errorMsg = `${inputRule.type} must be at most ${inputRule.maxLength} characters}`;
}

 return errorMsg;
}

