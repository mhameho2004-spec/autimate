import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import './Routine.css'

export default function Routine() {
  const { i18n } = useTranslation()
  const [suggestions, setSuggestions] = useState([])
  const [selectedTasks, setSelectedTasks] = useState([])
  const [manualTask, setManualTask] = useState({ name: '', duration: 30 })
  const [loading, setLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  // Fetch routine suggestions on component mount
  useEffect(() => {
    fetchSuggestions()
  }, [i18n.language])

  const fetchSuggestions = async () => {
    try {
      setLoading(true)
      // First check if suggestions are in sessionStorage from chat
      const storedSuggestions = sessionStorage.getItem('routineSuggestions')
      
      if (storedSuggestions) {
        setSuggestions(JSON.parse(storedSuggestions))
        sessionStorage.removeItem('routineSuggestions') // Clean up after use
      } else {
        // Fallback to API endpoint if not from chat
        const response = await fetch(
          `http://localhost:5000/api/routine-suggestions?language=${i18n.language}`
        )
        const data = await response.json()
        setSuggestions(data.suggestions)
      }
    } catch (error) {
      console.error('Error fetching suggestions:', error)
    } finally {
      setLoading(false)
    }
  }

  // Toggle task selection
  const toggleTaskSelection = (task) => {
    const isSelected = selectedTasks.find(t => t.id === task.id)
    if (isSelected) {
      setSelectedTasks(selectedTasks.filter(t => t.id !== task.id))
    } else {
      setSelectedTasks([...selectedTasks, task])
    }
  }

  // Add manual task
  const handleAddManualTask = (e) => {
    e.preventDefault()
    if (!manualTask.name.trim()) return

    const newTask = {
      id: Date.now(),
      name: manualTask.name,
      duration: parseInt(manualTask.duration),
      category: 'manual',
      icon: '✏️',
      isManual: true
    }

    setSelectedTasks([...selectedTasks, newTask])
    setManualTask({ name: '', duration: 30 })
  }

  // Remove selected task
  const removeTask = (taskId) => {
    setSelectedTasks(selectedTasks.filter(t => t.id !== taskId))
  }

  // Save routine
  const handleSaveRoutine = async () => {
    if (selectedTasks.length === 0) {
      alert(i18n.language === 'ar' ? 'اختر على الأقل مهمة واحدة' : 'Please select at least one task')
      return
    }

    try {
      setLoading(true)
      const response = await fetch('http://localhost:5000/api/save-routine', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          userId: 'user123', // في التطبيق الفعلي، ستكون من المستخدم المسجل
          tasks: selectedTasks,
          date: new Date().toISOString()
        })
      })

      const data = await response.json()
      if (data.success) {
        setSuccessMessage(data.message)
        setTimeout(() => setSuccessMessage(''), 3000)
      }
    } catch (error) {
      console.error('Error saving routine:', error)
    } finally {
      setLoading(false)
    }
  }

  // Calculate total duration
  const totalDuration = selectedTasks.reduce((sum, task) => sum + task.duration, 0)
  const hours = Math.floor(totalDuration / 60)
  const minutes = totalDuration % 60

  const isRtl = i18n.language === 'ar'

  return (
    <div className={`routine-container ${isRtl ? 'rtl' : 'ltr'}`}>
      <div className="routine-header">
        <h1>
          {i18n.language === 'ar' ? '📅 برنامجك اليومي' : '📅 Your Daily Routine'}
        </h1>
        <p>
          {i18n.language === 'ar' 
            ? 'اختر المهام المناسبة لطفلك أو أضف مهام جديدة'
            : 'Choose suitable tasks for your child or add new ones'
          }
        </p>
      </div>

      <div className="routine-content">
        {/* Left section - Suggestions */}
        <div className="suggestions-section">
          <div className="section-header">
            <h2>
              {i18n.language === 'ar' ? '💡 الاقتراحات المقترحة' : '💡 Suggested Tasks'}
            </h2>
            <button 
              className="refresh-btn"
              onClick={fetchSuggestions}
              disabled={loading}
            >
              {i18n.language === 'ar' ? '🔄 تحديث' : '🔄 Refresh'}
            </button>
          </div>

          {loading ? (
            <div className="loading">
              {i18n.language === 'ar' ? 'جاري التحميل...' : 'Loading...'}
            </div>
          ) : (
            <div className="suggestions-grid">
              {suggestions.map(task => (
                <div
                  key={task.id}
                  className={`suggestion-card ${
                    selectedTasks.find(t => t.id === task.id) ? 'selected' : ''
                  }`}
                  onClick={() => toggleTaskSelection(task)}
                >
                  <div className="task-icon">{task.icon}</div>
                  <div className="task-info">
                    <h3>{task.name}</h3>
                    <p className="task-duration">
                      {task.duration} {i18n.language === 'ar' ? 'دقيقة' : 'min'}
                    </p>
                  </div>
                  <div className="checkbox">
                    {selectedTasks.find(t => t.id === task.id) && '✓'}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right section - Selected tasks & Manual add */}
        <div className="selected-section">
          {/* Add manual task form */}
          <div className="manual-task-section">
            <h3>
              {i18n.language === 'ar' ? '➕ إضافة مهمة يدويًا' : '➕ Add Task Manually'}
            </h3>
            <form onSubmit={handleAddManualTask} className="manual-form">
              <div className="form-group">
                <input
                  type="text"
                  placeholder={i18n.language === 'ar' ? 'اسم المهمة' : 'Task name'}
                  value={manualTask.name}
                  onChange={(e) => setManualTask({ ...manualTask, name: e.target.value })}
                  className="input-field"
                />
              </div>
              <div className="form-group">
                <input
                  type="number"
                  placeholder={i18n.language === 'ar' ? 'الوقت بالدقائق' : 'Duration (minutes)'}
                  value={manualTask.duration}
                  onChange={(e) => setManualTask({ ...manualTask, duration: e.target.value })}
                  min="5"
                  max="180"
                  className="input-field"
                />
              </div>
              <button 
                type="submit"
                className="btn-add-manual"
              >
                {i18n.language === 'ar' ? 'إضافة' : 'Add'}
              </button>
            </form>
          </div>

          {/* Selected tasks list */}
          <div className="selected-tasks-section">
            <h3>
              {i18n.language === 'ar' 
                ? `📋 مهامك المختارة (${selectedTasks.length})`
                : `📋 Selected Tasks (${selectedTasks.length})`
              }
            </h3>

            {selectedTasks.length > 0 ? (
              <>
                <div className="tasks-list">
                  {selectedTasks.map((task, index) => (
                    <div key={task.id} className="selected-task-item">
                      <div className="task-number">{index + 1}</div>
                      <div className="task-details">
                        <span className="task-icon-small">{task.icon}</span>
                        <div>
                          <p className="task-name">{task.name}</p>
                          <p className="task-time">
                            {task.duration} {i18n.language === 'ar' ? 'دقيقة' : 'min'}
                          </p>
                        </div>
                      </div>
                      <button
                        className="btn-remove"
                        onClick={() => removeTask(task.id)}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>

                <div className="routine-summary">
                  <div className="summary-stat">
                    <span>{i18n.language === 'ar' ? 'إجمالي الوقت:' : 'Total Time:'}</span>
                    <strong>
                      {hours > 0 && `${hours}h `}{minutes}min
                    </strong>
                  </div>
                  <div className="summary-stat">
                    <span>{i18n.language === 'ar' ? 'عدد المهام:' : 'Tasks Count:'}</span>
                    <strong>{selectedTasks.length}</strong>
                  </div>
                </div>

                {successMessage && (
                  <div className="success-message">
                    ✓ {successMessage}
                  </div>
                )}

                <button
                  className="btn-save-routine"
                  onClick={handleSaveRoutine}
                  disabled={loading}
                >
                  {loading 
                    ? (i18n.language === 'ar' ? 'جاري الحفظ...' : 'Saving...')
                    : (i18n.language === 'ar' ? '💾 حفظ الروتين' : '💾 Save Routine')
                  }
                </button>
              </>
            ) : (
              <div className="empty-state">
                <p>
                  {i18n.language === 'ar'
                    ? '📭 لم تختر أي مهام بعد'
                    : '📭 No tasks selected yet'
                  }
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
