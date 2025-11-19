import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import { Mail, Phone, Github, Linkedin, Twitter, Globe } from 'lucide-react'
import api from '../services/api'

const Portfolio = () => {
  const { id } = useParams()
  const [portfolio, setPortfolio] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchPortfolio()
  }, [id])

  const fetchPortfolio = async () => {
    try {
      const response = await api.get(`/portfolios/${id}`)
      setPortfolio(response.data.data)
    } catch (error) {
      toast.error('Portfolio not found')
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading portfolio...</div>
      </div>
    )
  }

  if (!portfolio) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Portfolio Not Found</h2>
          <p className="text-gray-600">The portfolio you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  const { user, sections, projects } = portfolio

  return (
    <div className={`min-h-screen ${portfolio.theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white'}`}>
      {/* Hero Section */}
      <section className="py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          {user.avatar && (
            <img
              src={user.avatar}
              alt={user.name}
              className="w-32 h-32 rounded-full mx-auto mb-6 object-cover"
            />
          )}
          <h1 className="text-4xl md:text-6xl font-bold mb-4">{user.name}</h1>
          <p className="text-xl text-gray-600 mb-8">{user.bio}</p>
          
          {/* Social Links */}
          <div className="flex justify-center gap-4">
            {user.socialLinks?.github && (
              <a href={user.socialLinks.github} target="_blank" rel="noopener noreferrer">
                <Github className="w-6 h-6 hover:text-blue-600" />
              </a>
            )}
            {user.socialLinks?.linkedin && (
              <a href={user.socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-6 h-6 hover:text-blue-600" />
              </a>
            )}
            {user.socialLinks?.twitter && (
              <a href={user.socialLinks.twitter} target="_blank" rel="noopener noreferrer">
                <Twitter className="w-6 h-6 hover:text-blue-600" />
              </a>
            )}
            {user.socialLinks?.website && (
              <a href={user.socialLinks.website} target="_blank" rel="noopener noreferrer">
                <Globe className="w-6 h-6 hover:text-blue-600" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* About Section */}
      {sections.about?.enabled && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-center">About Me</h2>
            <p className="text-lg leading-relaxed text-center">
              {sections.about.content || 'No about content available.'}
            </p>
          </div>
        </section>
      )}

      {/* Skills Section */}
      {sections.skills?.enabled && sections.skills.items?.length > 0 && (
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-center">Skills</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {sections.skills.items.map((skill, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects Section */}
      {projects?.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-center">Projects</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <div key={project._id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  {project.images?.[0] && (
                    <img
                      src={project.images[0]}
                      alt={project.title}
                      className="w-full h-48 object-cover"
                    />
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                    <p className="text-gray-600 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies?.map((tech, index) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700"
                        >
                          Live Demo
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-gray-600 text-white px-4 py-2 rounded text-sm hover:bg-gray-700"
                        >
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      {sections.contact?.enabled && (
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-8">Get In Touch</h2>
            <div className="flex justify-center gap-8">
              {sections.contact.email && (
                <a
                  href={`mailto:${sections.contact.email}`}
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
                >
                  <Mail size={20} />
                  {sections.contact.email}
                </a>
              )}
              {sections.contact.phone && (
                <a
                  href={`tel:${sections.contact.phone}`}
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
                >
                  <Phone size={20} />
                  {sections.contact.phone}
                </a>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

export default Portfolio