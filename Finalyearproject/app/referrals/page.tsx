
'use client';
import Head from 'next/head';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useState } from 'react';

export default function Referrals() {
  const [referralCode] = useState('RAHUL2024');
  const [copied, setCopied] = useState(false);
  const [friendEmail, setFriendEmail] = useState('');

  const referralStats = {
    totalReferrals: 12,
    successfulReferrals: 8,
    pendingReferrals: 4,
    totalEarnings: 400,
    availableRewards: 250
  };

  const referralHistory = [
    { id: 1, email: 'priya@email.com', status: 'completed', reward: 50, date: '2024-01-20' },
    { id: 2, email: 'amit@email.com', status: 'completed', reward: 50, date: '2024-01-18' },
    { id: 3, email: 'sarah@email.com', status: 'pending', reward: 50, date: '2024-01-15' },
    { id: 4, email: 'mike@email.com', status: 'completed', reward: 50, date: '2024-01-12' }
  ];

  const copyReferralCode = () => {
    navigator.clipboard.writeText(`https://bookhub.com/register?ref=${referralCode}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the invitation
    alert(`Invitation sent to ${friendEmail}!`);
    setFriendEmail('');
  };

  return (
    <>
      <Head>
        <title>Referrals | BookHub</title>
      </Head>
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Referral Rewards Program</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Earn ₹50 for every friend who joins BookHub! Help your friends save money on textbooks and earn rewards.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 border text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">{referralStats.totalReferrals}</div>
            <p className="text-sm text-gray-600">Total Referrals</p>
          </div>
          <div className="bg-white rounded-lg p-6 border text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">{referralStats.successfulReferrals}</div>
            <p className="text-sm text-gray-600">Successful</p>
          </div>
          <div className="bg-white rounded-lg p-6 border text-center">
            <div className="text-3xl font-bold text-yellow-600 mb-2">{referralStats.pendingReferrals}</div>
            <p className="text-sm text-gray-600">Pending</p>
          </div>
          <div className="bg-white rounded-lg p-6 border text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">₹{referralStats.totalEarnings}</div>
            <p className="text-sm text-gray-600">Total Earned</p>
          </div>
          <div className="bg-white rounded-lg p-6 border text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">₹{referralStats.availableRewards}</div>
            <p className="text-sm text-gray-600">Available Balance</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Referral Section */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Share Your Referral Code</h2>
            
            {/* Referral Code */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Your Referral Code</label>
              <div className="flex items-center space-x-2">
                <div className="flex-1 bg-gray-50 border rounded-md px-4 py-3 font-mono text-lg font-bold text-blue-600">
                  {referralCode}
                </div>
                <button
                  onClick={copyReferralCode}
                  className={`px-4 py-3 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    copied 
                      ? 'bg-green-600 text-white' 
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {copied ? <i className="ri-check-line"></i> : <i className="ri-file-copy-line"></i>}
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Your friends get ₹25 off their first purchase, and you earn ₹50 when they make their first purchase!
              </p>
            </div>

            {/* Referral Link */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Your Referral Link</label>
              <div className="bg-gray-50 border rounded-md px-4 py-3 text-sm text-gray-600 break-all">
                https://bookhub.com/register?ref={referralCode}
              </div>
            </div>

            {/* Quick Share */}
            <div className="mb-6">
              <h3 className="font-medium text-gray-900 mb-3">Quick Share</h3>
              <div className="flex space-x-3">
                <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap">
                  <i className="ri-whatsapp-line mr-2"></i>WhatsApp
                </button>
                <button className="flex-1 bg-blue-400 text-white py-2 px-4 rounded-md hover:bg-blue-500 transition-colors cursor-pointer whitespace-nowrap">
                  <i className="ri-telegram-line mr-2"></i>Telegram
                </button>
                <button className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors cursor-pointer whitespace-nowrap">
                  <i className="ri-mail-line mr-2"></i>Email
                </button>
              </div>
            </div>

            {/* Send Personal Invite */}
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Send Personal Invite</h3>
              <form onSubmit={sendInvite} className="flex space-x-2">
                <input
                  type="email"
                  value={friendEmail}
                  onChange={(e) => setFriendEmail(e.target.value)}
                  placeholder="Friend's email address"
                  required
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Send Invite
                </button>
              </form>
            </div>
          </div>

          {/* How It Works */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">How It Works</h2>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">1</span>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Share Your Code</h3>
                  <p className="text-sm text-gray-600">Send your referral code to friends who need textbooks.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">2</span>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Friend Signs Up</h3>
                  <p className="text-sm text-gray-600">They create an account using your referral code.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">3</span>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">They Get Discount</h3>
                  <p className="text-sm text-gray-600">Your friend gets ₹25 off their first purchase.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">4</span>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">You Earn Rewards</h3>
                  <p className="text-sm text-gray-600">Get ₹50 credited to your account when they make their first purchase.</p>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-md">
              <div className="flex items-center space-x-2">
                <i className="ri-gift-line text-yellow-600"></i>
                <span className="font-medium text-yellow-800">Bonus Tip!</span>
              </div>
              <p className="text-sm text-yellow-700 mt-1">
                Refer 10 friends in a month and get an extra ₹200 bonus!
              </p>
            </div>
          </div>
        </div>

        {/* Referral History */}
        <div className="mt-8 bg-white rounded-lg shadow-sm border">
          <div className="px-6 py-4 border-b">
            <h2 className="text-xl font-semibold text-gray-900">Referral History</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Friend's Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reward</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {referralHistory.map((referral) => (
                  <tr key={referral.id}>
                    <td className="px-6 py-4 text-sm text-gray-900">{referral.email}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        referral.status === 'completed' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {referral.status === 'completed' ? 'Completed' : 'Pending'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-green-600">
                      ₹{referral.reward}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {new Date(referral.date).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Withdraw Earnings */}
        <div className="mt-8 bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Withdraw Your Earnings</h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">Available Balance: <span className="font-bold text-green-600">₹{referralStats.availableRewards}</span></p>
              <p className="text-sm text-gray-500 mt-1">Minimum withdrawal amount is ₹100</p>
            </div>
            <button className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors cursor-pointer whitespace-nowrap">
              Withdraw to Bank Account
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
