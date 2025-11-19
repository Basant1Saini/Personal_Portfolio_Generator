import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Eye, Edit, Trash2 } from 'lucide-react'
import { toast } from 'react-hot-toast'
import api from '../services/api'

const Dashboard = () => {
  const [portfolios, setPortfolios] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchPortfolios()
  }, [])

  const fetchPortfolios = async () => {
    try {
      const response = await api.get('/portfolios/user/me')
      setPortfolios(response.data.data)
    } catch (error) {
      toast.error('Failed to fetch portfolios')
    } finally {
      setIsLoading(false)
    }
  }

  const deletePortfolio = async (id) => {
    if (!confirm('Are you sure you want to delete this portfolio?')) return

    try {
      await api.delete(`/portfolios/${id}`)
      setPortfolios(portfolios.filter(p => p._id !== id))
      toast.success('Portfolio deleted successfully')
    } catch (error) {
      toast.error('Failed to delete portfolio')
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Portfolios</h1>
        <Link
          to="/create"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <Plus size={20} />
          Create New
        </Link>
      </div>

      {portfolios.length === 0 ? (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No portfolios yet
          </h3>
          <p className="text-gray-600 mb-4">
            Create your first portfolio to get started
          </p>
          <Link
            to="/create"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Create Portfolio
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolios.map((portfolio) => (
            <div key={portfolio._id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{portfolio.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {portfolio.description || 'No description'}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>Theme: {portfolio.theme}</span>
                  <span>{portfolio.views} views</span>
                </div>
                <div className="flex gap-2">
                  <Link
                    to={`/portfolio/${portfolio._id}`}
                    className="flex-1 bg-gray-100 text-gray-700 px-3 py-2 rounded text-center hover:bg-gray-200 flex items-center justify-center gap-1"
                  >
                    <Eye size={16} />
                    View
                  </Link>
                  <button className="flex-1 bg-blue-100 text-blue-700 px-3 py-2 rounded hover:bg-blue-200 flex items-center justify-center gap-1">
                    <Edit size={16} />
                    Edit
                  </button>
                  <button
                    onClick={() => deletePortfolio(portfolio._id)}
                    className="flex-1 bg-red-100 text-red-700 px-3 py-2 rounded hover:bg-red-200 flex items-center justify-center gap-1"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Dashboard