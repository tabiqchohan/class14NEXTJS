 "use client";
 import { useState } from "react";
 import { useSignUp } from "@clerk/nextjs";
 import { useRouter } from "next/navigation";
 const RegisterPage = ()=> {
    const {isLoaded,signUp,setActive}=useSignUp();
    const[email,setEmail]=useState('');
    const[firstName,setFirstName]=useState('');
    const[lastName,setLastName]=useState('');
    const[password,setPassword]=useState('');
    const[pendingVerification,setPendingVerification]=useState(false);
    const[code,setCode]=useState('');
    const router = useRouter();
    //Form Submit
    const handleSubmit = async (e)=>{};
    //Verify User Email Code
    const onPressVerify = async (e)=> {};
    return(
        <div className="border p-5 rounded" style={{width: '500px'}}>
            <h1 className="text-2xl mb-4">RegisterPage</h1>
        
        </div>
    )
}
export default RegisterPage;