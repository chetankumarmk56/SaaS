
import { useAuth } from '../context/AuthContext';
import { User } from 'lucide-react';

export const Profile = () => {
  const { user } = useAuth();

  if (!user) {
    return <div className="p-4 bg-gray-50 min-h-screen">Loading...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-semibold text-gray-900">Profile Settings</h1>
      
      <div className="bg-white shadow pt-6 pb-8 px-4 sm:px-6 lg:px-8 rounded-lg border border-gray-100">
        <div className="flex items-center mb-8">
          <div className="h-24 w-24 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 border-4 border-white shadow-sm">
            <User className="h-12 w-12" />
          </div>
          <div className="ml-6">
            <h2 className="text-xl font-bold text-gray-900">{user.full_name || 'No Name Set'}</h2>
            <p className="text-sm text-gray-500">{user.email}</p>
            <span className="inline-flex mt-2 items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
              Active Account
            </span>
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6 mb-6">
            <div className="sm:col-span-3">
              <label htmlFor="first-name" className="block text-sm font-medium text-gray-700">
                Full name
              </label>
              <div className="mt-1">
                <input
                  type="text"
                  name="first-name"
                  id="first-name"
                  readOnly
                  value={user.full_name || ''}
                  className="shadow-sm focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-gray-300 rounded-md bg-gray-50"
                />
              </div>
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email address
              </label>
              <div className="mt-1">
                <input
                  type="email"
                  name="email"
                  id="email"
                  readOnly
                  value={user.email}
                  className="shadow-sm focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-gray-300 rounded-md bg-gray-50"
                />
              </div>
            </div>
          </div>
          <div className="pt-5 border-t border-gray-200">
            <div className="flex justify-end">
              <button
                type="button"
                className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
