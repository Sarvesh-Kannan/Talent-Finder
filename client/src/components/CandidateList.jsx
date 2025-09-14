import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCandidates } from '../services/api';
import {
  Search as SearchIcon,
  Clear as ClearIcon,
  Visibility as ViewIcon,
  Star as StarIcon,
} from '@mui/icons-material';

const CandidateList = () => {
  const navigate = useNavigate();
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalCandidates, setTotalCandidates] = useState(0);
  const [filters, setFilters] = useState({
    minScore: '',
    maxSalary: '',
    skills: '',
    education: '',
  });

  const educationLevels = [
    'Doctorate',
    'Master\'s Degree',
    'Bachelor\'s Degree',
    'Associate\'s Degree',
    'High School Diploma',
  ];

  const fetchCandidates = async () => {
    try {
      setLoading(true);
      const validFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v !== '')
      );
      
      const data = await getCandidates(page + 1, rowsPerPage, validFilters);
      setCandidates(data.candidates);
      setTotalCandidates(data.totalCandidates);
    } catch (err) {
      console.error('Error fetching candidates:', err);
      setError('Failed to load candidates. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, [page, rowsPerPage]);

  const handleChangePage = (newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters({
      ...filters,
      [name]: value,
    });
  };

  const handleApplyFilters = () => {
    setPage(0);
    fetchCandidates();
  };

  const handleClearFilters = () => {
    setFilters({
      minScore: '',
      maxSalary: '',
      skills: '',
      education: '',
    });
    setPage(0);
    // We'll let the apply button handle the actual fetch
  };

  const handleViewCandidate = (email) => {
    navigate(`/candidates/${email}`);
  };

  const renderSkillChips = (skills = []) => {
    if (!skills.length) return <p className="text-gray-500 text-sm">No skills listed</p>;
    
    return (
      <div className="flex flex-wrap gap-1">
        {skills.slice(0, 3).map((skill, index) => (
          <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
            {skill}
          </span>
        ))}
        {skills.length > 3 && (
          <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
            +{skills.length - 3} more
          </span>
        )}
      </div>
    );
  };

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-red-50 p-6 rounded-lg text-center">
          <p className="text-red-700">{error}</p>
          <button 
            className="mt-4 px-4 py-2 bg-primary-main text-white rounded-md hover:bg-primary-dark transition-colors"
            onClick={fetchCandidates}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Candidate List</h1>
      <p className="text-gray-600 mb-8">
        Browse and filter all candidates in your talent pool.
      </p>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md mb-8 custom-slide-in">
        <div className="p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Filters</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label htmlFor="minScore" className="block text-sm font-medium text-gray-700 mb-1">
                Minimum Score
              </label>
              <input
                type="number"
                id="minScore"
                name="minScore"
                value={filters.minScore}
                onChange={handleFilterChange}
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-main focus:ring focus:ring-primary-light focus:ring-opacity-50"
                min="0"
                max="100"
              />
            </div>
            <div>
              <label htmlFor="maxSalary" className="block text-sm font-medium text-gray-700 mb-1">
                Maximum Salary
              </label>
              <input
                type="number"
                id="maxSalary"
                name="maxSalary"
                value={filters.maxSalary}
                onChange={handleFilterChange}
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-main focus:ring focus:ring-primary-light focus:ring-opacity-50"
                min="0"
              />
            </div>
            <div>
              <label htmlFor="skills" className="block text-sm font-medium text-gray-700 mb-1">
                Skills (comma separated)
              </label>
              <input
                type="text"
                id="skills"
                name="skills"
                value={filters.skills}
                onChange={handleFilterChange}
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-main focus:ring focus:ring-primary-light focus:ring-opacity-50"
                placeholder="e.g. Python, React, AWS"
              />
            </div>
            <div>
              <label htmlFor="education" className="block text-sm font-medium text-gray-700 mb-1">
                Education Level
              </label>
              <select
                id="education"
                name="education"
                value={filters.education}
                onChange={handleFilterChange}
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-main focus:ring focus:ring-primary-light focus:ring-opacity-50"
              >
                <option value="">Any</option>
                {educationLevels.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-4 flex justify-end space-x-3">
            <button
              onClick={handleClearFilters}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 flex items-center transition-colors"
            >
              <ClearIcon className="w-4 h-4 mr-2" />
              Clear
            </button>
            <button
              onClick={handleApplyFilters}
              className="px-4 py-2 bg-primary-main text-white rounded-md hover:bg-primary-dark flex items-center transition-colors"
            >
              <SearchIcon className="w-4 h-4 mr-2" />
              Apply Filters
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden custom-slide-in" style={{ animationDelay: '0.2s' }}>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Score
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Education
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Experience
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Skills
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Salary Expectation
                </th>
                <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-10 text-center">
                    <div className="flex justify-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-main"></div>
                    </div>
                  </td>
                </tr>
              ) : candidates.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-10 text-center text-gray-500">
                    No candidates found
                  </td>
                </tr>
              ) : (
                candidates.map((candidate) => (
                  <tr 
                    key={candidate.email}
                    className={`hover:bg-gray-50 cursor-pointer transition-colors ${
                      candidate.score > 70 ? 'bg-green-50' : ''
                    }`}
                    onClick={() => handleViewCandidate(candidate.email)}
                  >
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{candidate.name || 'Unnamed'}</div>
                        <div className="text-sm text-gray-500">{candidate.location || 'Location not specified'}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className="text-sm font-bold mr-2">{candidate.score}</span>
                        {candidate.score > 70 && <StarIcon className="h-4 w-4 text-yellow-500" />}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {candidate.education?.highest_level || 'Not specified'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {candidate.work_experiences?.length > 0 
                        ? `${candidate.work_experiences.length} roles`
                        : 'No experience'}
                    </td>
                    <td className="px-6 py-4">
                      {renderSkillChips(candidate.skills)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {candidate.annual_salary_expectation?.['full-time'] || 'Not specified'}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button 
                        className="text-primary-main hover:text-primary-dark p-1 rounded-full hover:bg-gray-100 transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleViewCandidate(candidate.email);
                        }}
                      >
                        <ViewIcon className="h-5 w-5" />
                        <span className="sr-only">View</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="bg-white px-4 py-3 border-t border-gray-200 sm:px-6 flex items-center justify-between">
          <div className="flex-1 flex justify-between sm:hidden">
            <button
              onClick={() => handleChangePage(page - 1)}
              disabled={page === 0}
              className={`relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md ${
                page === 0 
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              Previous
            </button>
            <button
              onClick={() => handleChangePage(page + 1)}
              disabled={page >= Math.ceil(totalCandidates / rowsPerPage) - 1}
              className={`ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md ${
                page >= Math.ceil(totalCandidates / rowsPerPage) - 1
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              Next
            </button>
          </div>
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                Showing <span className="font-medium">{page * rowsPerPage + 1}</span> to{' '}
                <span className="font-medium">
                  {Math.min((page + 1) * rowsPerPage, totalCandidates)}
                </span>{' '}
                of <span className="font-medium">{totalCandidates}</span> results
              </p>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-700">Rows per page:</span>
                <select
                  value={rowsPerPage}
                  onChange={handleChangeRowsPerPage}
                  className="rounded border-gray-300 text-sm focus:border-primary-main focus:ring focus:ring-primary-light focus:ring-opacity-50"
                >
                  {[5, 10, 25, 50].map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
                
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                  <button
                    onClick={() => handleChangePage(0)}
                    disabled={page === 0}
                    className={`relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium ${
                      page === 0 
                        ? 'text-gray-300 cursor-not-allowed' 
                        : 'text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    <span className="sr-only">First</span>
                    <span>«</span>
                  </button>
                  <button
                    onClick={() => handleChangePage(page - 1)}
                    disabled={page === 0}
                    className={`relative inline-flex items-center px-2 py-2 border border-gray-300 bg-white text-sm font-medium ${
                      page === 0 
                        ? 'text-gray-300 cursor-not-allowed' 
                        : 'text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    <span className="sr-only">Previous</span>
                    <span>‹</span>
                  </button>
                  
                  {[...Array(Math.min(5, Math.ceil(totalCandidates / rowsPerPage)))].map((_, i) => {
                    const pageNumber = page - 2 + i;
                    if (pageNumber < 0 || pageNumber >= Math.ceil(totalCandidates / rowsPerPage)) {
                      return null;
                    }
                    return (
                      <button
                        key={pageNumber}
                        onClick={() => handleChangePage(pageNumber)}
                        className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                          page === pageNumber
                            ? 'z-10 bg-primary-main text-white border-primary-main'
                            : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                        }`}
                      >
                        {pageNumber + 1}
                      </button>
                    );
                  })}
                  
                  <button
                    onClick={() => handleChangePage(page + 1)}
                    disabled={page >= Math.ceil(totalCandidates / rowsPerPage) - 1}
                    className={`relative inline-flex items-center px-2 py-2 border border-gray-300 bg-white text-sm font-medium ${
                      page >= Math.ceil(totalCandidates / rowsPerPage) - 1
                        ? 'text-gray-300 cursor-not-allowed' 
                        : 'text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    <span className="sr-only">Next</span>
                    <span>›</span>
                  </button>
                  <button
                    onClick={() => handleChangePage(Math.ceil(totalCandidates / rowsPerPage) - 1)}
                    disabled={page >= Math.ceil(totalCandidates / rowsPerPage) - 1}
                    className={`relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium ${
                      page >= Math.ceil(totalCandidates / rowsPerPage) - 1
                        ? 'text-gray-300 cursor-not-allowed' 
                        : 'text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    <span className="sr-only">Last</span>
                    <span>»</span>
                  </button>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateList; 