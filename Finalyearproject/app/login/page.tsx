"use client";
import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
	const [formData, setFormData] = useState({
		email: "",
		password: "",
		userType: "buyer",
	});
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState("");
	const router = useRouter();

	const handleWhatsAppShare = (bookTitle: string, bookId: string) => {
		const bookUrl = typeof window !== "undefined" ? encodeURIComponent(window.location.origin + "/books/" + bookId) : "";
		const message = `Check out this book: ${encodeURIComponent(bookTitle)}%0A${bookUrl}`;
		const whatsappUrl = `https://wa.me/?text=${message}`;
		window.open(whatsappUrl, "_blank");
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError("");
		setIsLoading(true);
		// ...existing login logic...
	};

	const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	const handleSocialLogin = (provider: string) => {
		setError("Social login is not yet implemented. Please use email/password login.");
	};

	return (
		<>
			<Head>
				<title>Login | BookHub</title>
			</Head>
			<div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
				<div className="max-w-md w-full space-y-8">
					<div className="text-center">
						<Link href="/" className="inline-flex items-center space-x-2 mb-6">
							<div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
								<i className="ri-book-line text-white text-xl"></i>
							</div>
							<span className="text-2xl font-bold text-gray-900">BookHub</span>
						</Link>
						<h2 className="text-3xl font-bold text-gray-900">Welcome Back</h2>
						<p className="mt-2 text-gray-600">Sign in to your account</p>
					</div>

					{/* WhatsApp Demo Card */}
					<div className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center mt-8">
						<h3 className="text-lg font-semibold mb-2">Sample Book Title</h3>
						<button
							onClick={() => handleWhatsAppShare("Sample Book Title", "sample-book-id")}
							className="flex items-center bg-green-500 text-white px-3 py-2 rounded hover:bg-green-600 transition-colors mt-2"
							title="Share on WhatsApp"
						>
							<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="mr-1">
								<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.298-.018-.458.13-.606.134-.133.298-.347.447-.52.151-.174.2-.298.3-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.571-.01-.198 0-.52.074-.792.372-.272.298-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.099 3.2 5.077 4.363.71.306 1.263.489 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.617h-.001a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.455 4.436-9.89 9.893-9.89 2.64 0 5.122 1.029 6.988 2.896a9.825 9.825 0 0 1 2.896 6.994c-.003 5.455-4.438 9.89-9.893 9.89m8.413-18.306A11.815 11.815 0 0 0 12.05.001C5.495 0 .001 5.493 0 12.245a11.96 11.96 0 0 0 1.624 6.021L.057 23.943a1.004 1.004 0 0 0 1.192 1.192l5.697-1.522a11.93 11.93 0 0 0 5.104 1.188h.005c6.553 0 11.847-5.393 11.849-12.042a11.82 11.82 0 0 0-3.473-8.39"/>
							</svg>
							Share on WhatsApp
						</button>
					</div>

					{/* Login Form */}
					<form className="mt-8 space-y-6" onSubmit={handleSubmit}>
						<div className="rounded-md shadow-sm -space-y-px">
							<div>
								<label htmlFor="email" className="block text-sm font-medium text-gray-700">
									Email address
								</label>
								<input
									id="email"
									name="email"
									type="email"
									autoComplete="email"
									required
									value={formData.email}
									onChange={handleChange}
									className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
									placeholder="Enter your email"
								/>
							</div>
							<div className="mt-4">
								<label htmlFor="password" className="block text-sm font-medium text-gray-700">
									Password
								</label>
								<input
									id="password"
									name="password"
									type="password"
									required
									value={formData.password}
									onChange={handleChange}
									className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
									placeholder="Enter your password"
								/>
							</div>
						</div>

						{error && (
							<div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
								{error}
							</div>
						)}

						<div className="flex items-center justify-between">
							<div className="flex items-center">
								<input
									id="remember-me"
									name="remember-me"
									type="checkbox"
									className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
								/>
								<label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900 cursor-pointer">
									Remember me
								</label>
							</div>
							<Link href="/forgot-password" className="text-sm text-blue-600 hover:text-blue-500 cursor-pointer">
								Forgot password?
							</Link>
						</div>

						<button
							type="submit"
							disabled={isLoading}
							className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-400 cursor-pointer whitespace-nowrap"
						>
							{isLoading ? (
								<div className="flex items-center">
									<i className="ri-loader-4-line animate-spin mr-2"></i>
									Signing in...
								</div>
							) : (
								`Sign in as ${formData.userType === 'buyer' ? 'Buyer' : 'Seller'}`
							)}
						</button>

						<div className="text-center">
							<p className="text-sm text-gray-600">
								Don't have an account?{' '}
								<Link href="/register" className="font-medium text-blue-600 hover:text-blue-500 cursor-pointer">
									Sign up here
								</Link>
							</p>
						</div>
					</form>

					{/* Social Login Section */}
					<div className="mt-6">
						<div className="relative">
							<div className="absolute inset-0 flex items-center">
								<div className="w-full border-t border-gray-300" />
							</div>
							<div className="relative flex justify-center text-sm">
								<span className="px-2 bg-gray-50 text-gray-500">Or continue with</span>
							</div>
						</div>

						<div className="mt-6 grid grid-cols-2 gap-3">
							<button
								onClick={() => handleSocialLogin('google')}
								disabled={isLoading}
								className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 cursor-pointer whitespace-nowrap disabled:opacity-50"
							>
								<i className="ri-google-fill text-red-500 mr-2"></i>
								Google
							</button>
							<button
								onClick={() => handleSocialLogin('facebook')}
								disabled={isLoading}
								className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 cursor-pointer whitespace-nowrap disabled:opacity-50"
							>
								<i className="ri-facebook-fill text-blue-600 mr-2"></i>
								Facebook
							</button>
						</div>
					</div>

				</div>
			</div>
		</>
	);
}
