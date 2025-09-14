import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAnalytics, getTopCandidates } from '../services/api';
import {
  People as PeopleIcon,
  School as SchoolIcon,
  AttachMoney as MoneyIcon,
  Star as StarIcon,
  WorkOutline as WorkIcon,
  ArrowForward as ArrowForwardIcon
} from '@mui/icons-material';

const Dashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [topCandidates, setTopCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [analyticsData, topCandidatesData] = await Promise.all([
          getAnalytics(),
          getTopCandidates(3),
        ]);
        setAnalytics(analyticsData);
        setTopCandidates(topCandidatesData);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError('Failed to load dashboard data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-main"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-red-50 p-4 rounded-md text-center">
          <p className="text-red-700">{error}</p>
          <button 
            className="mt-2 px-4 py-2 bg-primary-main text-white rounded-md hover:bg-primary-dark transition-colors"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  // Extract data for display
  const totalCandidates = analytics?.totalCandidates || 0;
  const educationDistribution = analytics?.educationDistribution || {};
  const topSkills = analytics?.topSkills || {};
  const salaryDistribution = analytics?.salaryDistribution || {};
  const averageScore = analytics?.averageScore || 0;

  // Get the most common education level
  const mostCommonEducation = Object.entries(educationDistribution)
    .sort((a, b) => b[1] - a[1])[0]?.[0] || 'Not Available';

  // Get the most common salary range
  const mostCommonSalary = Object.entries(salaryDistribution)
    .filter(([key]) => key !== 'Not Specified')
    .sort((a, b) => b[1] - a[1])[0]?.[0] || 'Not Available';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Talent Dashboard</h1>
      <p className="text-gray-600 mb-8">
        Welcome to your talent acquisition dashboard. Here's an overview of your candidate pool.
      </p>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Candidates */}
        <div className="bg-white rounded-lg shadow-md p-6 transform transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          <div className="flex items-center mb-4">
            <div className="rounded-full bg-blue-100 p-3 mr-4">
              <PeopleIcon className="h-6 w-6 text-primary-main" />
            </div>
            <h2 className="text-lg font-semibold text-gray-700">Total Candidates</h2>
          </div>
          <p className="text-4xl font-bold text-primary-main">{totalCandidates}</p>
        </div>

        {/* Most Common Education */}
        <div className="bg-white rounded-lg shadow-md p-6 transform transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          <div className="flex items-center mb-4">
            <div className="rounded-full bg-green-100 p-3 mr-4">
              <SchoolIcon className="h-6 w-6 text-green-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-700">Most Common Education</h2>
          </div>
          <p className="text-xl font-bold text-gray-800">{mostCommonEducation}</p>
        </div>

        {/* Most Common Salary */}
        <div className="bg-white rounded-lg shadow-md p-6 transform transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          <div className="flex items-center mb-4">
            <div className="rounded-full bg-yellow-100 p-3 mr-4">
              <MoneyIcon className="h-6 w-6 text-yellow-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-700">Most Common Salary</h2>
          </div>
          <p className="text-xl font-bold text-gray-800">{mostCommonSalary}</p>
        </div>

        {/* Average Score */}
        <div className="bg-white rounded-lg shadow-md p-6 transform transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          <div className="flex items-center mb-4">
            <div className="rounded-full bg-purple-100 p-3 mr-4">
              <StarIcon className="h-6 w-6 text-purple-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-700">Average Score</h2>
          </div>
          <p className="text-4xl font-bold text-primary-main">{averageScore.toFixed(1)}</p>
        </div>
      </div>

      {/* Top Candidates and Skills */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Candidates */}
        <div className="bg-white rounded-lg shadow-md p-6 custom-slide-in">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Top Candidates</h2>
            <Link 
              to="/top-candidates"
              className="text-primary-main hover:text-primary-dark flex items-center transition-colors"
            >
              View all <ArrowForwardIcon className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <div className="divide-y">
            {topCandidates.map((candidate, index) => (
              <div 
                key={candidate.email} 
                className="py-4 flex items-center"
              >
                <div className={`flex-shrink-0 h-12 w-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${
                  index === 0 ? 'bg-yellow-500' : 
                  index === 1 ? 'bg-gray-400' : 
                  index === 2 ? 'bg-amber-700' : 'bg-primary-main'
                }`}>
                  {index + 1}
                </div>
                <div className="ml-4 flex-grow">
                  <Link 
                    to={`/candidates/${candidate.email}`}
                    className="text-lg font-medium text-gray-900 hover:text-primary-main transition-colors"
                  >
                    {candidate.name || 'Unnamed Candidate'}
                  </Link>
                  <div className="flex items-center text-sm text-gray-500">
                    <span className="font-semibold text-primary-main mr-2">Score: {candidate.score}</span>
                    {candidate.education?.highest_level && (
                      <span className="mr-2 flex items-center">
                        <SchoolIcon className="h-3 w-3 mr-1" />
                        {candidate.education.highest_level}
                      </span>
                    )}
                    {candidate.work_experiences?.length > 0 && (
                      <span className="flex items-center">
                        <WorkIcon className="h-3 w-3 mr-1" />
                        {candidate.work_experiences[0].roleName} at {candidate.work_experiences[0].company}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Skills */}
        <div className="bg-white rounded-lg shadow-md p-6 custom-slide-in" style={{ animationDelay: '0.2s' }}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Top Skills in Candidate Pool</h2>
            <Link 
              to="/analytics"
              className="text-primary-main hover:text-primary-dark flex items-center transition-colors"
            >
              View analytics <ArrowForwardIcon className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {Object.entries(topSkills).slice(0, 5).map(([skill, count], index) => (
              <div key={skill} className="flex items-center">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <WorkIcon className="h-5 w-5 text-primary-main" />
                </div>
                <div className="ml-4 flex-grow">
                  <div className="flex justify-between">
                    <span className="text-gray-900 font-medium">{skill}</span>
                    <span className="text-gray-500">{count} candidates</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5 mt-1">
                    <div 
                      className="bg-primary-main h-2.5 rounded-full" 
                      style={{ width: `${Math.min((count / totalCandidates) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Call to action */}
      <div className="mt-8 flex justify-center">
        <Link
          to="/candidates"
          className="px-6 py-3 bg-primary-main text-white rounded-md hover:bg-primary-dark transition-colors text-lg font-medium shadow-md hover:shadow-lg transform transition-transform hover:-translate-y-1"
        >
          Browse All Candidates
        </Link>
      </div>
    </div>
  );
};

export default Dashboard; 