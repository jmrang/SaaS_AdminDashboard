import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ThemeContextProvider } from './context/ThemeContext';
import { AuthContextProvider } from './context/AuthContext';
import { NotificationsContextProvider } from './context/NotificationsContext';
import { routes } from './routes';

const router = createBrowserRouter(routes);

export default function App() {
  return (
    <ThemeContextProvider>
      <AuthContextProvider>
        <NotificationsContextProvider>
          <RouterProvider router={router} />
        </NotificationsContextProvider>
      </AuthContextProvider>
    </ThemeContextProvider>
  );
}
