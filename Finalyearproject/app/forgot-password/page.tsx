'use client';
import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ForgotPassword() {
  const [step, setStep] = useState<'email' | 'verification' | 'reset'>('email');
  const [email, setEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [codeSent, setCodeSent] = useState(false);
  const [generatedCode, setGeneratedCode] = useState('');
  const router = useRouter();

  // Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Password validation requirements
  const passwordRequirements = {
    minLength: newPassword.length >= 6,
    hasUpperCase: /[A-Z]/.test(newPassword),
    hasLowerCase: /[a-z]/.test(newPassword),
    hasNumber: /\d/.test(newPassword),
    hasSpecialChar: /[!@#$%^&*]/.test(newPassword)
  };

  const isPasswordValid = Object.values(passwordRequirements).every(req => req);
  const isEmailValid = emailRegex.test(email);
  const passwordsMatch = newPassword === confirmPassword && newPassword !== '';

  // Generate 6-digit verification code
  const generateVerificationCode = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  // Step 1: Send verification code
  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    if (!isEmailValid) {
      setError('Please enter a valid email address');
      setIsLoading(false);
      return;
    }

    try {
      const code = generateVerificationCode();
      setGeneratedCode(code);

      // In production, send this code via email
      // For now, we display it to the user (demo mode)
      console.log('🔐 Verification code generated:', code);

      const response = await fetch('http://localhost:5000/api/v1/auth/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          verificationCode: code
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to send verification code');
      }

      setSuccess(`✅ Verification code sent to ${email}`);
      setCodeSent(true);
      setStep('verification');
    } catch (err: any) {
      console.error('❌ Error:', err);
      setError(err.message || 'Failed to send verification code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Step 2: Verify the code
  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    if (!verificationCode) {
      setError('Please enter the verification code');
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/v1/auth/verify-code', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          verificationCode: verificationCode
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Invalid verification code');
      }

      setSuccess('✅ Code verified successfully');
      setStep('reset');
    } catch (err: any) {
      console.error('❌ Error:', err);
      setError(err.message || 'Invalid or expired verification code');
    } finally {
      setIsLoading(false);
    }
  };

  // Step 3: Reset password
  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    if (!isPasswordValid) {
      setError('Password does not meet requirements');
      setIsLoading(false);
      return;
    }

    if (!passwordsMatch) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/v1/auth/reset-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          verificationCode: verificationCode,
          newPassword: newPassword
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to reset password');
      }

      setSuccess('✅ Password reset successfully! Redirecting to login...');
      setTimeout(() => {
        router.push('/login');
      }, 2000);
    } catch (err: any) {
      console.error('❌ Error:', err);
      setError(err.message || 'Failed to reset password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Forgot Password | BookHub</title>
      </Head>
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Reset Password
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            {step === 'email' && 'Enter your email to receive a verification code'}
            {step === 'verification' && 'Enter the code sent to your email'}
            {step === 'reset' && 'Create a new password'}
          </p>
        </div>

        <div className="mt-8 bg-white py-8 px-6 shadow-sm border rounded-lg">
          {/* Step 1: Enter Email */}
          {step === 'email' && (
            <form onSubmit={handleSendCode} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${
                    email && !isEmailValid ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter your registered email"
                />
                {email && !isEmailValid && (
                  <p className="mt-1 text-sm text-red-600">Please enter a valid email address</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading || !isEmailValid}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Sending...' : 'Send Verification Code'}
              </button>

              <Link href="/login" className="block text-center text-sm text-blue-600 hover:text-blue-700">
                Back to Login
              </Link>
            </form>
          )}

          {/* Step 2: Enter Verification Code */}
          {step === 'verification' && (
            <form onSubmit={handleVerifyCode} className="space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  📧 A verification code has been sent to <strong>{email}</strong>
                </p>
                {codeSent && (
                  <p className="text-xs text-blue-700 mt-2">
                    💡 Demo Mode: Code = <span className="font-mono font-bold text-blue-900 bg-blue-100 px-2 py-1 rounded">{generatedCode}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="code" className="block text-sm font-medium text-gray-700">
                  Verification Code
                </label>
                <input
                  id="code"
                  type="text"
                  required
                  maxLength={6}
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ''))}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-center text-2xl tracking-widest focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="000000"
                />
                <p className="text-xs text-gray-500 mt-1">Enter the 6-digit code</p>
              </div>

              <button
                type="submit"
                disabled={isLoading || verificationCode.length !== 6}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Verifying...' : 'Verify Code'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setStep('email');
                  setVerificationCode('');
                  setError('');
                  setSuccess('');
                }}
                className="w-full text-center text-sm text-blue-600 hover:text-blue-700"
              >
                Use different email
              </button>
            </form>
          )}

          {/* Step 3: Reset Password */}
          {step === 'reset' && (
            <form onSubmit={handleResetPassword} className="space-y-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <p className="text-sm text-green-800">✅ Email verified successfully</p>
              </div>

              <div>
                <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700">
                  New Password
                </label>
                <div className="relative">
                  <input
                    id="newPassword"
                    type={showPassword ? "text" : "password"}
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${
                      newPassword && !isPasswordValid ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter new password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
                  >
                    <i className={`ri-${showPassword ? 'eye-off' : 'eye'}-line text-xl`}></i>
                  </button>
                </div>

                {newPassword && (
                  <div className="mt-3 p-3 bg-gray-50 border border-gray-200 rounded-md">
                    <p className="text-xs font-semibold text-gray-700 mb-2">Password Requirements:</p>
                    <div className="space-y-1">
                      <div className={`flex items-center text-xs ${passwordRequirements.minLength ? 'text-green-600' : 'text-gray-500'}`}>
                        <i className={`ri-${passwordRequirements.minLength ? 'checkbox-circle-fill' : 'close-circle-line'} mr-2`}></i>
                        At least 6 characters
                      </div>
                      <div className={`flex items-center text-xs ${passwordRequirements.hasUpperCase ? 'text-green-600' : 'text-gray-500'}`}>
                        <i className={`ri-${passwordRequirements.hasUpperCase ? 'checkbox-circle-fill' : 'close-circle-line'} mr-2`}></i>
                        One uppercase letter (A-Z)
                      </div>
                      <div className={`flex items-center text-xs ${passwordRequirements.hasLowerCase ? 'text-green-600' : 'text-gray-500'}`}>
                        <i className={`ri-${passwordRequirements.hasLowerCase ? 'checkbox-circle-fill' : 'close-circle-line'} mr-2`}></i>
                        One lowercase letter (a-z)
                      </div>
                      <div className={`flex items-center text-xs ${passwordRequirements.hasNumber ? 'text-green-600' : 'text-gray-500'}`}>
                        <i className={`ri-${passwordRequirements.hasNumber ? 'checkbox-circle-fill' : 'close-circle-line'} mr-2`}></i>
                        One number (0-9)
                      </div>
                      <div className={`flex items-center text-xs ${passwordRequirements.hasSpecialChar ? 'text-green-600' : 'text-gray-500'}`}>
                        <i className={`ri-${passwordRequirements.hasSpecialChar ? 'checkbox-circle-fill' : 'close-circle-line'} mr-2`}></i>
                        One special character (!@#$%^&*)
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${
                      confirmPassword && !passwordsMatch ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Confirm your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
                  >
                    <i className={`ri-${showConfirmPassword ? 'eye-off' : 'eye'}-line text-xl`}></i>
                  </button>
                </div>
                {confirmPassword && !passwordsMatch && (
                  <p className="mt-1 text-sm text-red-600">Passwords do not match</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading || !isPasswordValid || !passwordsMatch}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Resetting...' : 'Reset Password'}
              </button>

              <Link href="/login" className="block text-center text-sm text-blue-600 hover:text-blue-700">
                Back to Login
              </Link>
            </form>
          )}

          {/* Error Message */}
          {error && (
            <div className="mt-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
              {error}
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="mt-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md text-sm">
              {success}
            </div>
          )}
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-between items-center text-xs">
          <div className={`flex-1 h-1 mr-2 rounded ${step === 'email' || step === 'verification' || step === 'reset' ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
          <span className={`px-2 py-1 rounded ${step === 'email' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}>1</span>
          <div className={`flex-1 h-1 mx-2 rounded ${step === 'verification' || step === 'reset' ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
          <span className={`px-2 py-1 rounded ${step === 'verification' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}>2</span>
          <div className={`flex-1 h-1 ml-2 rounded ${step === 'reset' ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
          <span className={`px-2 py-1 rounded ${step === 'reset' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}>3</span>
        </div>
      </div>
    </div>
  );
}