// Base44 API Client - Mock implementation for development
// Replace this with your actual Base44 client implementation

const mockDelay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms))

// Mock user data
const mockUser = {
  email: 'Demo@user.com',
  full_name: 'Demo User',
  id: 'user-1'
}

// Mock entities storage
const mockStorage = {
  Partnership: [],
  LovePoint: [],
  WishlistItem: [],
  Achievement: [],
  ChatMessage: [],
  SharedMedia: [],
  User: [mockUser]
}

export const base44 = {
  auth: {
    me: async () => {
      await mockDelay(300)
      return mockUser
    },
    login: async (email, password) => {
      await mockDelay(500)
      return { user: mockUser, token: 'mock-token' }
    },
    logout: async () => {
      await mockDelay(200)
      return true
    }
  },
  entities: {
    Partnership: {
      filter: async (query = {}, sort = null, limit = null) => {
        await mockDelay(300)
        let results = [...mockStorage.Partnership]
        
        // Apply filters
        Object.keys(query).forEach(key => {
          results = results.filter(item => item[key] === query[key])
        })
        
        // Apply sorting (simplified)
        if (sort) {
          const [field, direction] = sort.startsWith('-') 
            ? [sort.slice(1), 'desc'] 
            : [sort, 'asc']
          results.sort((a, b) => {
            const aVal = a[field] || 0
            const bVal = b[field] || 0
            return direction === 'desc' ? bVal - aVal : aVal - bVal
          })
        }
        
        // Apply limit
        if (limit) {
          results = results.slice(0, limit)
        }
        
        return results
      },
      create: async (data) => {
        await mockDelay(400)
        const newItem = {
          id: `partnership-${Date.now()}`,
          ...data,
          created_date: new Date().toISOString()
        }
        mockStorage.Partnership.push(newItem)
        return newItem
      },
      update: async (id, data) => {
        await mockDelay(300)
        const index = mockStorage.Partnership.findIndex(p => p.id === id)
        if (index !== -1) {
          mockStorage.Partnership[index] = { ...mockStorage.Partnership[index], ...data }
          return mockStorage.Partnership[index]
        }
        return null
      },
      delete: async (id) => {
        await mockDelay(200)
        const index = mockStorage.Partnership.findIndex(p => p.id === id)
        if (index !== -1) {
          mockStorage.Partnership.splice(index, 1)
          return true
        }
        return false
      }
    },
    LovePoint: {
      filter: async (query = {}, sort = null, limit = null) => {
        await mockDelay(300)
        let results = [...mockStorage.LovePoint]
        
        Object.keys(query).forEach(key => {
          results = results.filter(item => item[key] === query[key])
        })
        
        if (sort) {
          const [field, direction] = sort.startsWith('-') 
            ? [sort.slice(1), 'desc'] 
            : [sort, 'asc']
          results.sort((a, b) => {
            const aVal = a[field] || new Date(0)
            const bVal = b[field] || new Date(0)
            if (aVal instanceof Date || typeof aVal === 'string') {
              return direction === 'desc' 
                ? new Date(bVal) - new Date(aVal)
                : new Date(aVal) - new Date(bVal)
            }
            return direction === 'desc' ? bVal - aVal : aVal - bVal
          })
        }
        
        if (limit) {
          results = results.slice(0, limit)
        }
        
        return results
      },
      create: async (data) => {
        await mockDelay(400)
        const newItem = {
          id: `lovepoint-${Date.now()}`,
          ...data,
          created_date: new Date().toISOString()
        }
        mockStorage.LovePoint.push(newItem)
        return newItem
      }
    },
    WishlistItem: {
      filter: async (query = {}, sort = null, limit = null) => {
        await mockDelay(300)
        let results = [...mockStorage.WishlistItem]
        
        Object.keys(query).forEach(key => {
          results = results.filter(item => item[key] === query[key])
        })
        
        if (sort) {
          const [field, direction] = sort.startsWith('-') 
            ? [sort.slice(1), 'desc'] 
            : [sort, 'asc']
          results.sort((a, b) => {
            const aVal = a[field] || 0
            const bVal = b[field] || 0
            return direction === 'desc' ? bVal - aVal : aVal - bVal
          })
        }
        
        if (limit) {
          results = results.slice(0, limit)
        }
        
        return results
      },
      create: async (data) => {
        await mockDelay(400)
        const newItem = {
          id: `wishlist-${Date.now()}`,
          ...data,
          created_date: new Date().toISOString()
        }
        mockStorage.WishlistItem.push(newItem)
        return newItem
      },
      update: async (id, data) => {
        await mockDelay(300)
        const index = mockStorage.WishlistItem.findIndex(w => w.id === id)
        if (index !== -1) {
          mockStorage.WishlistItem[index] = { ...mockStorage.WishlistItem[index], ...data }
          return mockStorage.WishlistItem[index]
        }
        return null
      },
      delete: async (id) => {
        await mockDelay(200)
        const index = mockStorage.WishlistItem.findIndex(w => w.id === id)
        if (index !== -1) {
          mockStorage.WishlistItem.splice(index, 1)
          return true
        }
        return false
      }
    },
    Achievement: {
      filter: async (query = {}, sort = null, limit = null) => {
        await mockDelay(300)
        let results = [...mockStorage.Achievement]
        
        Object.keys(query).forEach(key => {
          results = results.filter(item => item[key] === query[key])
        })
        
        if (sort) {
          const [field, direction] = sort.startsWith('-') 
            ? [sort.slice(1), 'desc'] 
            : [sort, 'asc']
          results.sort((a, b) => {
            const aVal = a[field] || 0
            const bVal = b[field] || 0
            return direction === 'desc' ? bVal - aVal : aVal - bVal
          })
        }
        
        if (limit) {
          results = results.slice(0, limit)
        }
        
        return results
      }
    },
    ChatMessage: {
      filter: async (query = {}, sort = null, limit = null) => {
        await mockDelay(300)
        let results = [...mockStorage.ChatMessage]
        
        Object.keys(query).forEach(key => {
          results = results.filter(item => item[key] === query[key])
        })
        
        if (sort) {
          const [field, direction] = sort.startsWith('-') 
            ? [sort.slice(1), 'desc'] 
            : [sort, 'asc']
          results.sort((a, b) => {
            const aVal = a[field] || new Date(0)
            const bVal = b[field] || new Date(0)
            if (aVal instanceof Date || typeof aVal === 'string') {
              return direction === 'desc' 
                ? new Date(bVal) - new Date(aVal)
                : new Date(aVal) - new Date(bVal)
            }
            return direction === 'desc' ? bVal - aVal : aVal - bVal
          })
        }
        
        if (limit) {
          results = results.slice(0, limit)
        }
        
        return results
      },
      create: async (data) => {
        await mockDelay(400)
        const newItem = {
          id: `message-${Date.now()}`,
          ...data,
          created_date: new Date().toISOString()
        }
        mockStorage.ChatMessage.push(newItem)
        return newItem
      }
    },
    SharedMedia: {
      filter: async (query = {}, sort = null, limit = null) => {
        await mockDelay(300)
        let results = [...mockStorage.SharedMedia]
        
        Object.keys(query).forEach(key => {
          results = results.filter(item => item[key] === query[key])
        })
        
        if (sort) {
          const [field, direction] = sort.startsWith('-') 
            ? [sort.slice(1), 'desc'] 
            : [sort, 'asc']
          results.sort((a, b) => {
            const aVal = a[field] || new Date(0)
            const bVal = b[field] || new Date(0)
            if (aVal instanceof Date || typeof aVal === 'string') {
              return direction === 'desc' 
                ? new Date(bVal) - new Date(aVal)
                : new Date(aVal) - new Date(bVal)
            }
            return direction === 'desc' ? bVal - aVal : aVal - bVal
          })
        }
        
        if (limit) {
          results = results.slice(0, limit)
        }
        
        return results
      },
      create: async (data) => {
        await mockDelay(400)
        const newItem = {
          id: `media-${Date.now()}`,
          ...data,
          created_date: new Date().toISOString()
        }
        mockStorage.SharedMedia.push(newItem)
        return newItem
      },
      delete: async (id) => {
        await mockDelay(200)
        const index = mockStorage.SharedMedia.findIndex(m => m.id === id)
        if (index !== -1) {
          mockStorage.SharedMedia.splice(index, 1)
          return true
        }
        return false
      }
    },
    User: {
      list: async () => {
        await mockDelay(300)
        return mockStorage.User
      },
      update: async (id, data) => {
        await mockDelay(300)
        const index = mockStorage.User.findIndex(u => u.id === id)
        if (index !== -1) {
          mockStorage.User[index] = { ...mockStorage.User[index], ...data }
          return mockStorage.User[index]
        }
        return null
      }
    }
  }
}

