export interface User {
  id: number
  fullName: string
  githubUrl: string
  avatar: string
  componentName: string
  to: string
}

export const users: User[] = [
  {
    id: 1,
    fullName: 'Тихонов Марк Артемович',
    githubUrl: 'https://github.com/Fan5ku',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mark',
    componentName: 'MarkProfile',
    to: '/user/1',
  },
  {
    id: 2,
    fullName: 'Теплякова Валерия Викторовна',
    githubUrl: 'https://github.com/schuylrs88',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Valeria',
    componentName: 'LeraProfile',
    to: '/teplyakova-lera',
  },
  {
    id: 4,
    fullName: 'Касихин Артем Максимович',
    githubUrl: 'https://github.com/artemia-ai',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Artem',
    componentName: 'DefaultProfile',
    to: '/user/4',
  },
  {
    id: 3,
    fullName: 'Сибирев Валерий Михайлович',
    githubUrl: 'https://github.com/fanlinedev',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Valeriy',
    componentName: 'ValeriyProfile',
    to: '/valeriy-sibirev',
  },
]
