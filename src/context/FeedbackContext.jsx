
import { createContext, useState, useEffect } from 'react'

export const FeedbackContext = createContext();

export const FeedbackProvider = ({ children }) => {
    const [isLoading, setIsLoading] = useState(true)
    const [feedback, setFeedback] = useState([])
    const [feedbackEdit, setFeedbackEdit] = useState({
        item: {},
        edit: false
    })

    const API_URL = 'https://postgre-feedback-app.onrender.com/api/feedback'

    useEffect(() => {
        fetchFeedback()
    }, [])

    // Get all feedback
    const fetchFeedback = async () => {
        try {
            const response = await fetch(API_URL)

            if (!response.ok) {
                throw new Error('Failed to fetch feedback')
            }

            const data = await response.json()
            setFeedback(data)
        } catch (error) {
            console.error('Error fetching feedback:', error)
        } finally {
            setIsLoading(false)
        }
    }

    // Add feedback
    const addFeedback = async (newFeedback) => {
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newFeedback)
            })

            if (!response.ok) {
                throw new Error('Failed to add feedback')
            }

            const data = await response.json()
            setFeedback((prevFeedback) => [data, ...prevFeedback])
        } catch (error) {
            console.error('Error adding feedback:', error)
        }
    }

    // Delete feedback
    const deleteFeedback = async (id) => {
        if (window.confirm('Are you sure you want to delete?')) {
            try {
                const response = await fetch(`${API_URL}/${id}`, {
                    method: 'DELETE'
                })

                if (!response.ok) {
                    throw new Error('Failed to delete feedback')
                }

                setFeedback((prevFeedback) =>
                    prevFeedback.filter((item) => item.id !== id)
                )
            } catch (error) {
                console.error('Error deleting feedback:', error)
            }
        }
    }

    // Select feedback for editing
    const editFeedback = (item) => {
        setFeedbackEdit({
            item,
            edit: true
        })
    }

    // Update feedback
    const updateFeedback = async (id, updItem) => {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updItem)
            })

            if (!response.ok) {
                throw new Error('Failed to update feedback')
            }

            const data = await response.json()

            setFeedback((prevFeedback) =>
                prevFeedback.map((item) =>
                    item.id === id ? data : item
                )
            )
        } catch (error) {
            console.error('Error updating feedback:', error)
        }
    }

    return (
        <FeedbackContext.Provider
            value={{
                feedback,
                deleteFeedback,
                addFeedback,
                editFeedback,
                feedbackEdit,
                updateFeedback,
                isLoading
            }}
        >
            {children}
        </FeedbackContext.Provider>
    )
}
