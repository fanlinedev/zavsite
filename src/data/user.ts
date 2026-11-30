export interface User {
  id: number
  fullName: string
  phone: string
  avatar: string
  componentName: string
}

export const users: User[] = [
  { 
    id: 1, 
    fullName: 'Тихонов Марк Артемович', 
    phone: '+7 (912) 111-22-33',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mark',
    componentName: 'MarkProfile' 
  },
  { 
    id: 2, 
    fullName: 'Теплякова Валерия Викторовна', 
    phone: '+7 (923) 222-33-44',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Valeria',
    componentName: 'DefaultProfile' 
  },
  { 
    id: 3, 
    fullName: 'Сибирев Валерий Михайлович', 
    phone: '+7 (934) 333-44-55',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Valeriy',
    componentName: 'DefaultProfile' 
  },
  { 
    id: 4, 
    fullName: 'Касихин Артем Максимович', 
    phone: '+7 (945) 444-55-66',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Artem',
    componentName: 'DefaultProfile' 
  },
]