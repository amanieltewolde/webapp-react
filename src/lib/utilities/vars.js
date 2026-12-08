export const pagesRoutes = [
    {
        path: '/',
        label: 'Home',
        isPublic: true,
    },
    {
        path: '/songs',
        label: 'Songs',
        isPublic: true,
    },
    {
        path: '/about',
        label: 'About',
        isPublic: true,
    },
    {
        path: '/new-song',
        label: 'Add song',
        isPublic: false,
    },
];

export const backendApi = 'http://localhost:3000/';