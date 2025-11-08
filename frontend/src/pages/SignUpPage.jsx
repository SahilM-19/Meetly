import React, {useState} from 'react'
import { Handshake } from 'lucide-react'
import { Link } from 'react-router'
import { useMutation } from '@tanstack/react-query';
import { useQueryClient } from '@tanstack/react-query';
import { signup } from '../lib/api';



const SignUpPage = () => {

  const [signupData, setSignupData] = useState({

    fullName: "",
    email: "",
    password: "",
    //confirmPassword: ""

  });

  const queryClient = useQueryClient();

  
  const {mutate: signupMutation, isPending, error} = useMutation({
    mutationFn: signup,
    onSuccess: () => queryClient.invalidateQueries({queryKey: ["authUser"]})//refetch auth user data after successful signup
  });
  
  const handleSignup = (e) => {
    e.preventDefault(); //prevent page reload on form submission
    signupMutation(signupData);//call the mutate function to trigger signup
  }
  
  return (
    <div className="h-screen flex items-center justify-center p-4 sm:p-6 md:p-8" data-theme="night">

      <div className="border border-primary/25 flex flex-col lg:flex-row w-full max-w-5xl mx-auto bg-base-100 rounded-xl shadow-lg overflow-hidden">
        
        {/* SiGNUP FORM - LEFT SIDE */}
        <div className="w-full lg:w-1/2 p-4 sm:p-8 flex flex-col ">
          {/* logo */}
          <div className ="mb-4 flex items-center justify-start">
            <Handshake className="size-9 text-primary" />
            <span className="ml-2 text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">Meetly</span>
          </div>

          {/* error message */}
          {error && (
            <div className="alert alert-error mb-4 text-xs">
              <span>{error.response.data.message || "Something went wrong. Please try again."}</span>
            </div>
          )}

          {/* signup form */}
          <form onSubmit={handleSignup}>

            <div className="space-y-4">
              
              <div>
                <h2 className="text-xl font-semibold">Create an Account</h2>
                <p className="text-sm opacity-70">Join Meetly and start your adventure!</p>
              </div>

              <div className="space-y-3">
                {/* FULL NAME */}
                <div className="form-control w-full">
                  <label className="label">
                    <span className="label-text"> Full Name</span>
                  </label>
                  <input type="text" 
                    placeholder='Enter your full name'
                    className='input input-bordered w-full'
                    value={signupData.fullName}
                    onChange={(e) => setSignupData({...signupData, fullName: e.target.value})}
                    required
                  />
                </div>
                
                {/* EMAIL */}
                <div className="form-control w-full">
                  <label className="label">
                    <span className="label-text"> Email</span>
                  </label>
                  <input type="email" 
                    placeholder='Enter your email'
                    className='input input-bordered w-full'
                    value={signupData.email}
                    onChange={(e) => setSignupData({...signupData, email: e.target.value})}
                    required
                  />
                </div>

                <div className="form-control w-full">
                  <label className="label">
                    <span className="label-text"> Password</span>
                  </label>
                  <input type="password" 
                    placeholder='Enter your password'
                    className='input input-bordered w-full'
                    value={signupData.password}
                    onChange={(e) => setSignupData({...signupData, password: e.target.value})}
                    required
                  />

                  <p className='text-xs opacity-70 mt-1 ml-1'>Password must be atleast 6 characters long</p>
                </div>

                <div className="form-control w-full">
                  <label className="label cursor-pointer justify-start gap-2">
                    <input type="checkbox" className="checkbox checkbox-sm" required/>
                    <span className='text-xs leading-tight'>
                      I agree to the {" "} 
                      <span className="text-primary hover:underline">Terms of Service</span> and {" "}
                      <span className="text-primary hover:underline">Privacy Policy</span>.
                    </span>
                  </label>
                </div>
              </div>
                
                
              {/* SIGNUP BUTTON */}
              <button type="submit" className="btn btn-info w-full">
                {isPending ? (
                  <>
                  <span className="loading loading-spinner loading-xs"></span>
                  Loading...
                  </>
                ) : ("Create Account")}
              </button>          

              <div className='text-center mt-4'>
                <p className='text-sm'>
                  Already have an account? {" "}
                  <Link to="/login" className="text-primary hover:underline">
                    Sign in
                  </Link>
                </p>
              </div>                          
              
            </div>

          </form>
        </div>

        {/* SIGNUP ILLUSTRATION - RIGHT SIDE */}
        <div className="hidden lg:flex w-full lg:w-1/2 bg-primary/10 items-center justify-center">
          <div className='max-w-md p-8'>

            <div className='relative aspect-square max-w-sm mx-auto'>
              <img src="/video.png" alt="Sign Up Illustration" className="w-full h-full" />
            </div>

            <div className='text-center space-y-3 mt-6'>
              <h2 className='text-xl font-semibold'>Welcome to Meetly!</h2>
              <p className='opacity-70 text-xs'>
                Practice conversations, make friends and improve your language skills together
              </p>
            </div>


          </div>
        </div>

      </div>
      
    </div>
  )
}

export default SignUpPage